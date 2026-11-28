// Never-throw input guards for the Date and Time engine. A tool runs each field through these; the first
// failure short-circuits to a validation-error InteractiveResult so the experience layer phrases it as
// "check your inputs" rather than crashing.

import type { DateTimeInput } from './types';
import { validationError } from '@lib/results/index';
import type { InteractiveResult } from '@lib/results/types';
import { parseISODate, parseISODateTime, type CivilDate, type CivilDateTime } from './models';
import { readClientI18n } from '@lib/i18n/client';

const tpl = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));

export interface Ok<T> { ok: true; value: T; }
export interface Err { ok: false; result: InteractiveResult; }
export type Coerced<T> = Ok<T> | Err;

function ok<T>(value: T): Ok<T> {
  return { ok: true, value };
}
function fail(message: string): Err {
  return { ok: false, result: validationError(message) };
}

/** A calendar date parsed from a 'YYYY-MM-DD' (or datetime-local) string, or a validation error. */
export function dateField(input: DateTimeInput, key: string, label: string): Coerced<CivilDate> {
  const ei = (readClientI18n().engine ?? {}) as Record<string, any>;
  const raw = input[key];
  if (raw === undefined || raw === '' || raw === null) {
    return fail(ei.errEnterCalcTpl ? tpl(ei.errEnterCalcTpl, { label }) : `Enter ${label} to calculate.`);
  }
  const parsed = parseISODate(String(raw));
  if (!parsed) return fail(ei.errInvalidDateTpl ? tpl(ei.errInvalidDateTpl, { label }) : `${label} is not a valid date.`);
  return ok(parsed);
}

/** A calendar date + wall-clock time parsed from a 'YYYY-MM-DDTHH:mm' string, or a validation error. */
export function datetimeField(input: DateTimeInput, key: string, label: string): Coerced<CivilDateTime> {
  const ei = (readClientI18n().engine ?? {}) as Record<string, any>;
  const raw = input[key];
  if (raw === undefined || raw === '' || raw === null) {
    return fail(ei.errEnterConvTpl ? tpl(ei.errEnterConvTpl, { label }) : `Enter ${label} to convert.`);
  }
  const parsed = parseISODateTime(String(raw));
  if (!parsed) return fail(ei.errInvalidDtTpl ? tpl(ei.errInvalidDtTpl, { label }) : `${label} is not a valid date and time.`);
  return ok(parsed);
}

/** An optional calendar date: blank yields `null` (the caller supplies a default like "today"). */
export function optionalDateField(input: DateTimeInput, key: string, label: string): Coerced<CivilDate | null> {
  const raw = input[key];
  if (raw === undefined || raw === '' || raw === null) return ok(null);
  const parsed = parseISODate(String(raw));
  if (!parsed) {
    const ei = (readClientI18n().engine ?? {}) as Record<string, any>;
    return fail(ei.errInvalidDateTpl ? tpl(ei.errInvalidDateTpl, { label }) : `${label} is not a valid date.`);
  }
  return ok(parsed);
}
