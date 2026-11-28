// Emergency Fund calculator. Recommends a cash buffer (months of expenses), shows progress against
// current savings, and the amount remaining.

import type { FinanceCalculator } from '../types';
import { successResult, card } from '@lib/results/index';
import type { ResultCard, BreakdownPart } from '@lib/results/types';
import { progressSpec } from '@lib/visualization/types';
import { money, percent, roundMoney } from '../format';
import { number, positive } from '../validation';
import { insight, milestone, assumption, toolDecision } from '../story';
import { readClientI18n } from '@lib/i18n/client';

function tpl(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}

export const emergencyFund: FinanceCalculator = {
  id: 'emergency-fund',
  family: 'savings',
  capabilities: { loadExample: true, undo: true },
  fields: [
    { id: 'expenses', label: 'Monthly expenses', type: 'currency', default: 3000, min: 0, presets: [
      { value: 2000 }, { value: 3000 }, { value: 5000 },
    ] },
    { id: 'months', label: 'Months of cover', type: 'integer', default: 6, min: 1, max: 24, step: 1, suffix: 'months', presets: [
      { label: '3', value: 3 }, { label: '6', value: 6 }, { label: '12', value: 12 },
    ] },
    { id: 'saved', label: 'Current emergency savings', type: 'currency', default: 0, min: 0, optional: true },
  ],
  scenarios: [
    { label: 'Student', values: { expenses: 1200, months: 3, saved: 500 } },
    { label: 'Family', values: { expenses: 4500, months: 6, saved: 8000 } },
    { label: 'Freelancer', values: { expenses: 3000, months: 12, saved: 5000 } },
  ],

  calculate(input, { currency, locale }) {
    const loc = locale && locale !== 'en' ? locale : '';
    const ei = loc ? (readClientI18n().engine ?? {}) as Record<string, any> : {};

    const expenses = positive(input, 'expenses', ei.fieldExpenses ?? 'your monthly expenses');
    if (!expenses.ok) return expenses.result;
    const months = positive(input, 'months', ei.fieldMonths ?? 'a number of months', { max: 24 });
    if (!months.ok) return months.result;
    const saved = number(input, 'saved', ei.fieldSaved ?? 'current savings', { optional: true, min: 0 });
    if (!saved.ok) return saved.result;

    const recommended = roundMoney(expenses.value * months.value);
    const remaining = roundMoney(Math.max(0, recommended - saved.value));
    const progressPct = recommended > 0 ? Math.min(100, (saved.value / recommended) * 100) : 0;
    const complete = saved.value >= recommended;

    const hero = card('recommended', ei.heroLabel ?? 'Recommended fund', money(recommended, currency), {
      raw: recommended, emphasis: 'hero', note: ei.heroNoteTpl ? tpl(ei.heroNoteTpl, { months: months.value }) : `${months.value} months of expenses`,
    });
    const metrics: ResultCard[] = [
      card('progress', ei.cardProgress ?? 'Progress', percent(progressPct), { raw: roundMoney(progressPct), emphasis: 'primary' }),
      card('remaining', ei.cardRemaining ?? 'Still to save', money(remaining, currency), { raw: remaining }),
      card('saved', ei.cardSaved ?? 'Saved so far', money(saved.value, currency), { raw: roundMoney(saved.value) }),
    ];

    const breakdown: BreakdownPart[] = [
      { id: 'saved', label: ei.partSaved ?? 'Saved', value: Math.min(saved.value, recommended), display: money(Math.min(saved.value, recommended), currency) },
      { id: 'remaining', label: ei.partRemaining ?? 'Remaining', value: remaining, display: money(remaining, currency) },
    ];

    const decMap: Record<string, string | undefined> = {
      'savings-goal-calculator': ei.decSavingsGoal,
      'compound-interest-calculator': ei.decCompound,
    };

    return successResult({
      hero,
      metrics,
      breakdown,
      insights: [
        complete
          ? insight(ei.insComplete ?? 'Your emergency fund is fully funded. That is a strong financial safety net.', 'positive')
          : insight(ei.insProgressTpl
              ? tpl(ei.insProgressTpl, { pct: percent(progressPct), remaining: money(remaining, currency) })
              : `You are ${percent(progressPct)} of the way there, with ${money(remaining, currency)} to go.`),
        insight(ei.insGuideline ?? 'A common guideline is three to six months of expenses, more if your income is variable.'),
      ],
      milestones: [
        milestone(ei.msComplete ?? 'Emergency fund complete', complete),
        milestone(ei.msHalf ?? 'Halfway funded', progressPct >= 50),
      ],
      assumptions: [
        assumption(ei.asmExpenses ?? 'Monthly expenses', money(expenses.value, currency)),
        assumption(ei.asmCover ?? 'Target cover', ei.coverTpl ? tpl(ei.coverTpl, { months: months.value }) : `${months.value} months`),
      ],
      decisions: [
        toolDecision('Plan monthly saving to close the gap', 'savings-goal-calculator'),
        toolDecision('Grow surplus cash with compounding', 'compound-interest-calculator'),
      ].map((d) => {
        const label = d.tool?.slug ? decMap[d.tool.slug] : undefined;
        return label ? { ...d, label } : d;
      }),
      nextQuestions: [
        ei.q1 ?? 'How much should I save each month to finish this?',
        ei.q2 ?? 'Where should I keep my emergency fund?',
      ],
      explanation: ei.explanationMetTpl && complete
        ? tpl(ei.explanationMetTpl, { expenses: money(expenses.value, currency), months: months.value, recommended: money(recommended, currency) })
        : (!complete && ei.explanationTpl
            ? tpl(ei.explanationTpl, { expenses: money(expenses.value, currency), months: months.value, recommended: money(recommended, currency), saved: money(saved.value, currency), remaining: money(remaining, currency) })
            : `With ${money(expenses.value, currency)} in monthly expenses, a ${months.value}-month emergency fund is ${money(recommended, currency)}.${complete ? ' You have already reached it.' : ` You have ${money(saved.value, currency)} saved, leaving ${money(remaining, currency)}.`}`),
      visualization: progressSpec(saved.value, recommended, { title: ei.vizTitle ?? 'Emergency fund progress' }),
      meta: { recommended, remaining },
    });
  },
};
