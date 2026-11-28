// Pregnancy due date. Naegele's count is 280 days from the first day of the last period when the
// cycle is 28 days. Each day the cycle differs from 28 moves the due date, the days remaining,
// and the estimated conception date. Weeks pregnant and the trimester boundaries stay anchored
// to the last period, which is the count a longer cycle would silently drop if the page only
// printed one shifted date.

import type { DateTimeTool } from '../types';
import { successResult, card, validationError } from '@lib/results/index';
import type { ResultCard } from '@lib/results/types';
import { addDays, compareCivil, daysBetween, type CivilDate } from '../models';
import { formatCivil, integer, plural } from '../format';
import { dateField, optionalDateField } from '../validation';
import { assumption, decisions, insight, milestone, toolDecision } from '../story';
import { readClientI18n } from '@lib/i18n/client';

const tpl = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));

const STANDARD_CYCLE = 28;
const NAEGELE_DAYS = 280;
const SECOND_TRIMESTER_DAY = 14 * 7;
const THIRD_TRIMESTER_DAY = 28 * 7;
/** About 44 weeks: past this, a last period cannot belong to a current pregnancy. */
export const MAX_GESTATION_DAYS = 44 * 7;

function fmtDate(c: CivilDate, ei: Record<string, any>): string {
  if (Array.isArray(ei.months) && ei.months.length === 12) {
    return tpl(ei.dateTpl ?? '{d} {m} {y}', { d: String(c.d), m: String(ei.months[c.m - 1]), y: String(c.y) });
  }
  return formatCivil(c);
}

function unitPlural(n: number, unit: 'day' | 'week', ei: Record<string, any>): string {
  const u = (ei.units ?? {}) as Record<string, [string, string]>;
  if (u[unit]) {
    const [sg, pl] = u[unit];
    return `${integer(n)} ${Math.abs(n) === 1 ? sg : pl}`;
  }
  return plural(n, unit);
}

function whole(input: Record<string, number | string>, key: string, label: string, min: number, max: number, ei: Record<string, any>): number | string {
  const raw = input[key];
  if (raw === undefined || raw === '' || raw === null) {
    return ei.errEnterLabelTpl ? tpl(ei.errEnterLabelTpl, { label }) : `Enter ${label}.`;
  }
  const n = typeof raw === 'number' ? raw : Number(String(raw).trim());
  if (!Number.isFinite(n) || !Number.isInteger(n)) {
    return ei.errWholeTpl ? tpl(ei.errWholeTpl, { label }) : `${label} should be a whole number.`;
  }
  if (n < min || n > max) {
    return ei.errRangeTpl ? tpl(ei.errRangeTpl, { label, min, max }) : `${label} should be between ${min} and ${max}.`;
  }
  return n;
}

function todayCivil(): CivilDate {
  const now = new Date();
  return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
}

function stamp(c: CivilDate): number {
  return c.y * 10000 + c.m * 100 + c.d;
}

function weeksPhrase(days: number, ei: Record<string, any>): string {
  const weeks = Math.floor(days / 7);
  const rest = days % 7;
  if (weeks === 0) return unitPlural(rest, 'day', ei);
  if (rest === 0) return unitPlural(weeks, 'week', ei);
  return `${unitPlural(weeks, 'week', ei)}${ei.listSep ?? ', '}${unitPlural(rest, 'day', ei)}`;
}

function trimesterOf(days: number, ei: Record<string, any>): { n: 1 | 2 | 3; name: string; lower: string } {
  if (days < SECOND_TRIMESTER_DAY) return { n: 1, name: ei.triFirst ?? 'First', lower: ei.triFirstLow ?? 'first' };
  if (days < THIRD_TRIMESTER_DAY) return { n: 2, name: ei.triSecond ?? 'Second', lower: ei.triSecondLow ?? 'second' };
  return { n: 3, name: ei.triThird ?? 'Third', lower: ei.triThirdLow ?? 'third' };
}

/** Names the day shift when the cycle is not 28. Absent at 28, so the usual case stays quiet. */
export function cycleShiftNote(cycle: number, ei: Record<string, any> = {}): string | undefined {
  const shift = cycle - STANDARD_CYCLE;
  if (shift === 0) return undefined;
  const days = Math.abs(shift);
  const dir = shift > 0 ? (ei.dirLater ?? 'later') : (ei.dirEarlier ?? 'earlier');
  if (ei.cycleShiftTpl) {
    return tpl(ei.cycleShiftTpl, { cycle, days: unitPlural(days, 'day', ei), dir });
  }
  return `A ${cycle} day cycle moves this due date ${plural(days, 'day')} ${dir} than a 28 day cycle. The page used ${cycle}.`;
}

export const pregnancyCalculator: DateTimeTool = {
  id: 'pregnancy',
  family: 'due-date',
  capabilities: { loadExample: true },
  fields: [
    { id: 'lmp', label: 'First day of last period', type: 'date', default: '' },
    {
      id: 'cycle',
      label: 'Cycle length (days)',
      type: 'integer',
      default: STANDARD_CYCLE,
      min: 21,
      max: 45,
      step: 1,
      help: 'A 28 day cycle is the usual count. A longer cycle moves the due date later by the same number of days.',
    },
    {
      id: 'asOf',
      label: 'Weeks pregnant on',
      type: 'date',
      default: '',
      optional: true,
      help: 'Leave blank to use today.',
    },
  ],

  calculate(input, opts) {
    const loc = opts?.locale && opts.locale !== 'en' ? opts.locale : '';
    const ei = loc ? (readClientI18n().engine ?? {}) as Record<string, any> : {};

    const lmp = dateField(input, 'lmp', ei.fieldLmp ?? 'the first day of the last period');
    if (!lmp.ok) return lmp.result;
    const asOf = optionalDateField(input, 'asOf', ei.fieldAsOf ?? 'the date to count from');
    if (!asOf.ok) return asOf.result;
    const cycle = whole(input, 'cycle', ei.fieldCycle ?? 'Cycle length', 21, 45, ei);
    if (typeof cycle === 'string') return validationError(cycle);

    const ref = asOf.value ?? todayCivil();
    if (compareCivil(lmp.value, ref) > 0) {
      return validationError(ei.errLmpAfterRef ?? 'The last period is after the date you are measuring from. Check the dates.');
    }
    if (daysBetween(lmp.value, ref) > MAX_GESTATION_DAYS) {
      return validationError(ei.errOver44Weeks ?? 'That last period is more than 44 weeks before the date you are counting from, which is longer than a pregnancy lasts. Check the year, or enter the most recent period.');
    }

    const dueDays = NAEGELE_DAYS + (cycle - STANDARD_CYCLE);
    const due = addDays(lmp.value, dueDays);
    const gestDays = daysBetween(lmp.value, ref);
    const left = daysBetween(ref, due);
    const trimester = trimesterOf(gestDays, ei);
    const second = addDays(lmp.value, SECOND_TRIMESTER_DAY);
    const third = addDays(lmp.value, THIRD_TRIMESTER_DAY);
    const conception = addDays(lmp.value, cycle - 14);
    const note = cycleShiftNote(cycle, ei);

    const hero = card('due', ei.heroLabel ?? 'Due date', fmtDate(due, ei), {
      raw: stamp(due),
      emphasis: 'hero',
      ...(note ? { note } : {}),
    });

    const countdownLabel = left < 0
      ? (ei.cardPastDue ?? 'Days past due')
      : left === 0
        ? (ei.cardDue ?? 'Due')
        : (ei.cardUntilDue ?? 'Days until due');
    const countdownValue = left === 0 ? (ei.valToday ?? 'Today') : unitPlural(Math.abs(left), 'day', ei);
    const secondStr = fmtDate(second, ei);
    const thirdStr = fmtDate(third, ei);
    const triNote = ei.triNoteTpl
      ? tpl(ei.triNoteTpl, { second: secondStr, third: thirdStr })
      : `Second trimester starts ${secondStr}. Third starts ${thirdStr}.`;
    const triValue = ei.triValueTpl
      ? tpl(ei.triValueTpl, { name: trimester.name, second: secondStr, third: thirdStr })
      : `${trimester.name}. Second starts ${secondStr}. Third starts ${thirdStr}.`;

    const metrics: ResultCard[] = [
      card('gestational-age', ei.cardGestAge ?? 'Weeks pregnant', weeksPhrase(gestDays, ei), { raw: gestDays }),
      card('trimester', ei.cardTrimester ?? 'Trimester', triValue, {
        raw: trimester.n,
        note: triNote,
      }),
      card('countdown', countdownLabel, countdownValue, { raw: left }),
      card('conception', ei.cardConception ?? 'Estimated conception', fmtDate(conception, ei), {
        raw: stamp(conception),
        note: ei.noteConception ?? 'Cycle length minus 14 days after the last period.',
      }),
    ];

    const insights = [
      insight(
        ei.insDueTpl
          ? tpl(ei.insDueTpl, { days: dueDays, lmp: fmtDate(lmp.value, ei) })
          : `The due date is ${dueDays} days after ${formatCivil(lmp.value)}. Weeks pregnant still count from that first day.`,
      ),
    ];

    const decMap: Record<string, string | undefined> = {
      'date-difference-calculator': ei.decDiff,
      'age-calculator': ei.decAge,
    };

    return successResult({
      hero,
      metrics,
      insights,
      assumptions: [
        assumption(ei.asmLmp ?? 'Last period', fmtDate(lmp.value, ei)),
        assumption(ei.asmCycle ?? 'Cycle length', unitPlural(cycle, 'day', ei)),
        assumption(ei.asmCounted ?? 'Counted on', fmtDate(ref, ei)),
        assumption(ei.asmRule ?? 'Due date rule', ei.ruleValTpl ? tpl(ei.ruleValTpl, { days: dueDays }) : `${dueDays} days after the last period`),
      ],
      milestones: [
        milestone(ei.msSecondTpl ? tpl(ei.msSecondTpl, { date: secondStr }) : `Second trimester ${secondStr}`, compareCivil(ref, second) >= 0),
        milestone(ei.msThirdTpl ? tpl(ei.msThirdTpl, { date: thirdStr }) : `Third trimester ${thirdStr}`, compareCivil(ref, third) >= 0),
        milestone(ei.msDueTpl ? tpl(ei.msDueTpl, { date: fmtDate(due, ei) }) : `Due date ${fmtDate(due, ei)}`, compareCivil(ref, due) >= 0),
      ],
      decisions: decisions([
        toolDecision('Count the days between two dates', 'date-difference-calculator'),
        toolDecision('Work out an exact age from a birth date', 'age-calculator'),
      ]).map((d) => {
        const label = d.tool?.slug ? decMap[d.tool.slug] : undefined;
        return label ? { ...d, label } : d;
      }),
      explanation: ei.explanationTpl
        ? tpl(ei.explanationTpl, {
            due: fmtDate(due, ei),
            dueDays,
            lmp: fmtDate(lmp.value, ei),
            ref: fmtDate(ref, ei),
            gest: weeksPhrase(gestDays, ei),
            trimester: trimester.lower,
            second: secondStr,
            third: thirdStr,
            conception: fmtDate(conception, ei),
          })
        : `The due date is ${formatCivil(due)}, ${dueDays} days after ${formatCivil(lmp.value)}. `
          + `On ${formatCivil(ref)} that is ${weeksPhrase(gestDays, ei)} pregnant, in the ${trimester.lower} trimester. `
          + `The second trimester starts ${secondStr} and the third starts ${thirdStr}, both counted from the last period. `
          + `Estimated conception is ${formatCivil(conception)}, cycle length minus 14 days after the last period. `
          + `This is date arithmetic for planning. It is not a scan and it is not a diagnosis. `
          + `With irregular cycles or PCOS the date can be off by a week or more, and an ultrasound dating scan gives a better date.`,
    });
  },
};
