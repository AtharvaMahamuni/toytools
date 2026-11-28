// Ovulation date and fertile window. Ovulation is one cycle length minus the luteal phase
// after the first day of the last period. A 14 day luteal phase is the usual count. A shorter
// phase moves ovulation later by the same number of days, which a page that hides the
// assumption would mark early. The fertile window is the five days before ovulation through
// the ovulation day. The next period follows the cycle length and does not move with the
// luteal phase.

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

const STANDARD_LUTEAL = 14;
const FERTILE_DAYS_BEFORE = 5;
/** Past this, rolling the cycle forward is guesswork: ask for a recent period instead. */
const MAX_ROLL_DAYS = 366;
/** Said with every result: the page is a calendar, not a contraceptive or a test. */
export const OVULATION_CAVEAT =
  'This is a calendar estimate, not a form of birth control, and it is not reliable for avoiding pregnancy. Ovulation timing varies from cycle to cycle.';

function fmtDate(c: CivilDate, ei: Record<string, any>): string {
  if (Array.isArray(ei.months) && ei.months.length === 12) {
    return tpl(ei.dateTpl ?? '{d} {m} {y}', { d: String(c.d), m: String(ei.months[c.m - 1]), y: String(c.y) });
  }
  return formatCivil(c);
}

function unitPlural(n: number, unit: 'day' | 'cycle', ei: Record<string, any>): string {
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

/** Names the day shift when the luteal phase is not 14. Absent at 14, so the usual case stays quiet. */
export function lutealShiftNote(luteal: number, ei: Record<string, any> = {}): string | undefined {
  const shift = STANDARD_LUTEAL - luteal;
  if (shift === 0) return undefined;
  const days = Math.abs(shift);
  const dir = shift > 0 ? (ei.dirLater ?? 'later') : (ei.dirEarlier ?? 'earlier');
  if (ei.lutealShiftTpl) {
    return tpl(ei.lutealShiftTpl, { luteal, days: unitPlural(days, 'day', ei), dir });
  }
  return `A ${luteal} day luteal phase moves ovulation ${plural(days, 'day')} ${dir} than a 14 day luteal phase. The page used ${luteal}.`;
}

export const ovulationCalculator: DateTimeTool = {
  id: 'ovulation',
  family: 'fertile-window',
  capabilities: { loadExample: true },
  fields: [
    { id: 'lmp', label: 'First day of last period', type: 'date', default: '' },
    {
      id: 'cycle',
      label: 'Cycle length (days)',
      type: 'integer',
      default: 28,
      min: 21,
      max: 45,
      step: 1,
      help: 'Days from one period start to the next. This sets the next period date.',
    },
    {
      id: 'luteal',
      label: 'Luteal phase (days)',
      type: 'integer',
      default: STANDARD_LUTEAL,
      min: 10,
      max: 16,
      step: 1,
      help: 'A 14 day luteal phase is the usual count. A shorter phase moves ovulation later by the same number of days.',
    },
    {
      id: 'asOf',
      label: 'Count on',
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
    const luteal = whole(input, 'luteal', ei.fieldLuteal ?? 'Luteal phase', 10, 16, ei);
    if (typeof luteal === 'string') return validationError(luteal);

    const ref = asOf.value ?? todayCivil();
    if (compareCivil(lmp.value, ref) > 0) {
      return validationError(ei.errLmpAfterRef ?? 'The last period is after the date you are measuring from. Check the dates.');
    }

    const sinceLmp = daysBetween(lmp.value, ref);
    if (sinceLmp > MAX_ROLL_DAYS) {
      return validationError(ei.errOverYear ?? 'That last period is more than a year before the date you are counting from. Enter the most recent period.');
    }
    // An old last period rolls forward whole cycles to the one the count date falls in, and the
    // result says so. Without this, every date it shows would already be past.
    const rolled = Math.floor(sinceLmp / cycle);
    const start = addDays(lmp.value, rolled * cycle);
    const ovulation = addDays(start, cycle - luteal);
    const windowStart = addDays(ovulation, -FERTILE_DAYS_BEFORE);
    const nextPeriod = addDays(start, cycle);
    const note = lutealShiftNote(luteal, ei);

    let statusLabel = ei.statusThisDate ?? 'This date';
    let statusValue = ei.statusInsideWindow ?? 'Inside the fertile window';
    let statusRaw = 0;
    if (compareCivil(ref, windowStart) < 0) {
      const days = daysBetween(ref, windowStart);
      statusLabel = ei.statusBeforeWindow ?? 'Before the window';
      statusValue = unitPlural(days, 'day', ei);
      statusRaw = -days;
    } else if (compareCivil(ref, ovulation) > 0) {
      const days = daysBetween(ovulation, ref);
      statusLabel = ei.statusAfterWindow ?? 'After the window';
      statusValue = unitPlural(days, 'day', ei);
      statusRaw = days;
    }

    const hero = card('ovulation', ei.heroLabel ?? 'Ovulation date', fmtDate(ovulation, ei), {
      raw: stamp(ovulation),
      emphasis: 'hero',
      ...(note ? { note } : {}),
    });

    const nextLabel = ei.cardNextPeriod ?? 'Next period';
    const windowRange = ei.rangeTpl
      ? tpl(ei.rangeTpl, { start: fmtDate(windowStart, ei), end: fmtDate(ovulation, ei) })
      : `${fmtDate(windowStart, ei)} to ${fmtDate(ovulation, ei)}`;

    const metrics: ResultCard[] = [
      card('fertile-window', ei.cardFertileWindow ?? 'Fertile window', windowRange, {
        raw: stamp(windowStart),
        note: ei.noteFertile ?? 'Five days before ovulation through the day of ovulation.',
      }),
      card('next-period', nextLabel, fmtDate(nextPeriod, ei), {
        raw: stamp(nextPeriod),
        note: rolled > 0
          ? (ei.noteNextRolled ?? 'One cycle length after the projected period start. The luteal phase does not move it.')
          : (ei.noteNextDirect ?? 'One cycle length after the last period. The luteal phase does not move it.'),
      }),
      card('window-status', statusLabel, statusValue, { raw: statusRaw }),
    ];

    const caveat = ei.caveat ?? OVULATION_CAVEAT;
    const insights = [
      ...(rolled > 0
        ? [insight(
          ei.insRolledTpl
            ? tpl(ei.insRolledTpl, { since: unitPlural(sinceLmp, 'day', ei), ref: fmtDate(ref, ei), rolled: unitPlural(rolled, 'cycle', ei), start: fmtDate(start, ei) })
            : `The last period you entered was ${plural(sinceLmp, 'day')} before ${formatCivil(ref)}, so these dates project ${plural(rolled, 'cycle')} forward, to a period starting ${formatCivil(start)}. Enter your latest period for a better estimate.`,
          'caution',
        )]
        : []),
      insight(caveat, 'caution'),
      insight(
        ei.insSummaryTpl
          ? tpl(ei.insSummaryTpl, { offset: cycle - luteal, start: fmtDate(start, ei), windowStart: fmtDate(windowStart, ei), ovulation: fmtDate(ovulation, ei), next: fmtDate(nextPeriod, ei) })
          : `Ovulation is ${cycle - luteal} days after ${formatCivil(start)}. The fertile window runs from ${formatCivil(windowStart)} to ${formatCivil(ovulation)}. The next period is ${formatCivil(nextPeriod)}. The luteal phase does not move it.`,
      ),
    ];

    const decMap: Record<string, string | undefined> = {
      'pregnancy-due-date-calculator': ei.decDue,
      'date-difference-calculator': ei.decDiff,
    };

    return successResult({
      hero,
      metrics,
      insights,
      assumptions: [
        assumption(ei.asmLmp ?? 'Last period', fmtDate(lmp.value, ei)),
        ...(rolled > 0 ? [assumption(ei.asmProjected ?? 'Projected period start', fmtDate(start, ei))] : []),
        assumption(ei.asmCycle ?? 'Cycle length', unitPlural(cycle, 'day', ei)),
        assumption(ei.asmLuteal ?? 'Luteal phase', unitPlural(luteal, 'day', ei)),
        assumption(ei.asmCounted ?? 'Counted on', fmtDate(ref, ei)),
      ],
      milestones: [
        milestone(ei.msWindowTpl ? tpl(ei.msWindowTpl, { date: fmtDate(windowStart, ei) }) : `Fertile window ${formatCivil(windowStart)}`, compareCivil(ref, windowStart) >= 0),
        milestone(ei.msOvulationTpl ? tpl(ei.msOvulationTpl, { date: fmtDate(ovulation, ei) }) : `Ovulation ${formatCivil(ovulation)}`, compareCivil(ref, ovulation) >= 0),
        milestone(ei.msNextTpl ? tpl(ei.msNextTpl, { date: fmtDate(nextPeriod, ei) }) : `Next period ${formatCivil(nextPeriod)}`, compareCivil(ref, nextPeriod) >= 0),
      ],
      decisions: decisions([
        toolDecision('Project a due date from the same last period', 'pregnancy-due-date-calculator'),
        toolDecision('Count the days between two dates', 'date-difference-calculator'),
      ]).map((d) => {
        const label = d.tool?.slug ? decMap[d.tool.slug] : undefined;
        return label ? { ...d, label } : d;
      }),
      explanation: ei.explanationTpl
        ? tpl(ei.explanationTpl, {
            ovulation: fmtDate(ovulation, ei),
            offset: cycle - luteal,
            start: fmtDate(start, ei),
            cycle,
            luteal,
            windowStart: fmtDate(windowStart, ei),
            next: fmtDate(nextPeriod, ei),
            caveat,
          })
        : `Ovulation is ${formatCivil(ovulation)}, ${cycle - luteal} days after ${formatCivil(start)}, `
          + `because the cycle is ${cycle} days and the luteal phase is ${luteal} days. `
          + `The fertile window is ${formatCivil(windowStart)} to ${formatCivil(ovulation)}. `
          + `The next period is ${formatCivil(nextPeriod)}. `
          + `This is date arithmetic. It is not an ovulation test and it does not predict a pregnancy. `
          + `${OVULATION_CAVEAT} With irregular cycles or PCOS the dates can be off by a week or more.`,
    });
  },
};
