// Cron Expression Parser. Reads a standard 5-field cron expression, describes it in plain English,
// counts how often it runs, and lists the next scheduled run times. Times are computed and shown in
// UTC so the answer does not depend on the viewer's zone; the guide states this. The next-run list
// reads the device clock (insight/metric text only, never an asserted example value).

import type { DateTimeTool } from '../types';
import { successResult, card, validationError } from '@lib/results/index';
import type { ResultCard } from '@lib/results/types';
import { insight, milestone, toolDecision, decisions } from '../story';
import { partsInZone, formatReading } from '../zones';
import { parseCron, describeCron, nextRuns, runsPerDay } from '../cron';
import { readClientI18n } from '@lib/i18n/client';

const tpl = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));

function formatRun(d: Date): string {
  return `${formatReading(partsInZone('UTC', d))} UTC`;
}

export const cronExpressionParser: DateTimeTool = {
  id: 'cron',
  family: 'schedule',
  capabilities: { loadExample: true },
  fields: [
    { id: 'expression', label: 'Cron expression', type: 'text', default: '',
      help: 'Five fields: minute hour day-of-month month day-of-week.' },
  ],

  calculate(input, opts) {
    const loc = opts?.locale && opts.locale !== 'en' ? opts.locale : '';
    const ei = loc ? (readClientI18n().engine ?? {}) as Record<string, any> : {};

    const raw = input.expression;
    if (raw === undefined || raw === '' || raw === null) {
      return validationError(ei.errEnterExpr ?? 'Enter a cron expression to parse.');
    }
    const parsed = parseCron(String(raw), ei);
    if (!parsed.ok) return validationError(parsed.error);

    const f = parsed.fields;
    const description = describeCron(f, ei);
    const perDay = runsPerDay(f);
    const upcoming = nextRuns(f, new Date(), 5);

    const hero = card('schedule', ei.heroLabel ?? 'Schedule', description, {
      raw: perDay ?? undefined,
      emphasis: 'hero',
      note: perDay !== null
        ? (ei.notePerDayTpl ? tpl(ei.notePerDayTpl, { n: perDay }) : `${perDay} times per day`)
        : (ei.noteVaries ?? 'Frequency varies by day'),
    });

    const metrics: ResultCard[] = [
      card('per-day', ei.cardPerDay ?? 'Runs per day', perDay !== null ? String(perDay) : (ei.valVaries ?? 'Varies'), {
        raw: perDay ?? undefined,
        note: perDay === null
          ? (ei.noteRestricted ?? 'Day-of-week or day-of-month is restricted')
          : (ei.noteUnrestricted ?? 'On unrestricted days'),
      }),
      card('next-run', ei.cardNextRun ?? 'Next run', upcoming[0] ? formatRun(upcoming[0]) : (ei.valNone4y ?? 'None within 4 years'), {}),
      card('after-that', ei.cardAfterThat ?? 'Then', upcoming[1] ? formatRun(upcoming[1]) : '-', {}),
      card('minutes-hours', ei.cardMinHours ?? 'Minutes / hours', `${f.minute.length} / ${f.hour.length}`, {
        note: ei.noteDistinct ?? 'Distinct values matched',
      }),
    ];

    const insights = [
      insight(ei.insPlainTpl ? tpl(ei.insPlainTpl, { desc: description.toLowerCase() }) : `In plain English: ${description.toLowerCase()}.`),
      upcoming.length > 0
        ? insight(ei.insNextTpl ? tpl(ei.insNextTpl, { time: formatRun(upcoming[0]) }) : `The next run is ${formatRun(upcoming[0])}.`)
        : insight(ei.insNoRun ?? 'No run time falls within the next four years.', 'warning'),
      !f.dowStar && !f.domStar
        ? insight(ei.insBothDays ?? 'Both day-of-month and day-of-week are set, so a day matches when either does.', 'info')
        : insight(ei.insUtc ?? 'All times are shown in UTC.'),
    ];

    const runList = upcoming.map((d, i) => `${i + 1}. ${formatRun(d)}`);
    const decMap: Record<string, string | undefined> = {
      'timezone-converter': ei.decTimezone,
      'unix-timestamp-converter': ei.decUnix,
    };

    return successResult({
      hero,
      metrics,
      insights,
      milestones: [
        milestone(ei.msOnceDay ?? 'Runs at least once a day', perDay === null || perDay >= 1),
        milestone(ei.msMoreHourly ?? 'Runs more than hourly', perDay !== null && perDay > 24),
      ],
      decisions: decisions([
        toolDecision('Convert a run time to another timezone', 'timezone-converter'),
        toolDecision('Turn a run time into a Unix timestamp', 'unix-timestamp-converter'),
      ]).map((d) => {
        const label = d.tool?.slug ? decMap[d.tool.slug] : undefined;
        return label ? { ...d, label } : d;
      }),
      nextQuestions: [
        ei.q1 ?? 'When does this cron job run next?',
        ei.q2 ?? 'How many times a day does this schedule fire?',
      ],
      explanation: ei.explanationTpl
        ? tpl(ei.explanationTpl, {
            expr: String(raw).trim(),
            desc: description,
            runs: runList.length
              ? (ei.runsBlockTpl ? tpl(ei.runsBlockTpl, { list: runList.join('\n') }) : `The next runs (UTC) are:\n${runList.join('\n')}`)
              : (ei.noRunsBlock ?? 'No upcoming runs were found within four years.'),
          })
        : `The expression "${String(raw).trim()}" means: ${description}. `
          + (runList.length ? `The next runs (UTC) are:\n${runList.join('\n')}` : 'No upcoming runs were found within four years.'),
      assumptions: [ei.asmUtc ?? 'Run times are calculated in UTC.'],
      meta: {
        minute: f.minute,
        hour: f.hour,
        dom: f.dom,
        month: f.month,
        dow: f.dow,
        perDay,
        nextRunISO: upcoming[0]?.toISOString() ?? null,
      },
    });
  },
};
