// Heart Rate Zone calculator: estimated maximum heart rate plus the five training zones. If a resting
// heart rate is supplied it switches to the Karvonen heart-rate-reserve method, which personalises the
// zones to your fitness rather than using a flat percentage of max.

import type { WellnessCalculator } from '../types';
import { successResult, card, validationError } from '@lib/results/index';
import type { ResultCard } from '@lib/results/types';
import { maxHeartRate, heartRateAt, type MaxHrMethod } from '../models';
import { numberField, optionalNumberField, selectField } from '../validation';
import { assumption, decisions, insight, toolDecision } from '../story';
import { partsSpec } from '@lib/visualization/types';
import { readClientI18n } from '@lib/i18n/client';

const tpl = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));

const METHODS = ['simple', 'tanaka'] as const;

interface Zone {
  id: string;
  name: string;
  /** Compact name for the chart's label column, which cannot hold the full descriptive name. */
  short: string;
  lo: number;
  hi: number;
}

const ZONES: Zone[] = [
  { id: 'zone1', name: 'Zone 1 — Very light (warm-up)', short: 'Z1 Warm-up', lo: 0.5, hi: 0.6 },
  { id: 'zone2', name: 'Zone 2 — Light (fat burn, base)', short: 'Z2 Fat burn', lo: 0.6, hi: 0.7 },
  { id: 'zone3', name: 'Zone 3 — Moderate (aerobic)', short: 'Z3 Aerobic', lo: 0.7, hi: 0.8 },
  { id: 'zone4', name: 'Zone 4 — Hard (anaerobic)', short: 'Z4 Hard', lo: 0.8, hi: 0.9 },
  { id: 'zone5', name: 'Zone 5 — Maximum (VO2 max)', short: 'Z5 Max', lo: 0.9, hi: 1.0 },
];

export const heartRateZonesCalculator: WellnessCalculator = {
  id: 'heart-rate-zones',
  family: 'cardio',
  capabilities: { loadExample: true, visualization: true },
  fields: [
    { id: 'age', label: 'Age', type: 'slider', default: 30, min: 10, max: 120, step: 1, suffix: 'years' },
    {
      id: 'method',
      label: 'Max HR formula',
      type: 'select',
      default: 'simple',
      options: [
        { value: 'simple', label: '220 − age (classic)' },
        { value: 'tanaka', label: '208 − 0.7 × age (Tanaka)' },
      ],
    },
    {
      id: 'resting',
      label: 'Resting heart rate (optional)',
      type: 'integer',
      default: 0,
      min: 0,
      max: 120,
      step: 1,
      suffix: 'bpm',
      optional: true,
      help: 'Add it to personalise the zones with the Karvonen method.',
    },
  ],

  calculate(input, opts) {
    const loc = opts?.locale && opts.locale !== 'en' ? opts.locale : '';
    const ei = loc ? (readClientI18n().engine ?? {}) as Record<string, any> : {};

    const method = selectField(input, 'method', ei.fieldMethod ?? 'a max heart rate formula', METHODS);
    if (!method.ok) return method.result;
    const age = numberField(input, 'age', ei.fieldAge ?? 'your age', { min: 10, max: 120 });
    if (!age.ok) return age.result;
    if (age.value <= 0) return validationError(ei.errAgeZero ?? 'Enter an age above zero to estimate your heart rate zones.');

    // Optional: blank means "no resting HR supplied", which selects the percent-of-max method
    // rather than failing. numberField would treat the blank as missing and error out.
    const rest = optionalNumberField(input, 'resting', ei.fieldResting ?? 'your resting heart rate', { min: 0, max: 120 });
    if (!rest.ok) return rest.result;

    const maxHr = maxHeartRate(age.value, method.value as MaxHrMethod);
    const restHr = rest.value;
    if (restHr > 0 && restHr >= maxHr) {
      return validationError(ei.errRestHigh ?? 'Your resting heart rate should be well below your estimated maximum. Re-check the value.');
    }
    const usesKarvonen = restHr > 0;
    const zonesMap = (ei.zones ?? {}) as Record<string, { name?: string; short?: string }>;

    const hero = card('max-hr', ei.heroLabel ?? 'Maximum heart rate', `${Math.round(maxHr)} bpm`, {
      raw: Math.round(maxHr),
      emphasis: 'hero',
      note: usesKarvonen
        ? (ei.noteKarvonen ?? 'zones personalised with resting HR')
        : method.value === 'tanaka'
          ? (ei.noteTanaka ?? 'Tanaka estimate')
          : '220 − age',
    });

    const metrics: ResultCard[] = ZONES.map((z) => {
      const lo = Math.round(heartRateAt(maxHr, restHr, z.lo));
      const hi = Math.round(heartRateAt(maxHr, restHr, z.hi));
      const zName = zonesMap[z.id]?.name ?? z.name;
      return card(z.id, zName, `${lo}–${hi} bpm`, {
        raw: lo,
        note: ei.zoneNoteTpl
          ? tpl(ei.zoneNoteTpl, { lo: Math.round(z.lo * 100), hi: Math.round(z.hi * 100) })
          : `${Math.round(z.lo * 100)}–${Math.round(z.hi * 100)}% intensity`,
      });
    });

    // Five near-identical "142–152 bpm" rows are the hardest thing on this page to scan. As a
    // ladder, bar length IS intensity, so the target zone is findable at a glance. Hardest first.
    const zoneLadder = partsSpec(
      [...ZONES].reverse().map((z) => {
        const lo = Math.round(heartRateAt(maxHr, restHr, z.lo));
        const hi = Math.round(heartRateAt(maxHr, restHr, z.hi));
        return { id: z.id, label: zonesMap[z.id]?.short ?? z.short, value: hi, display: `${lo}–${hi}` };
      }),
      {
        kind: 'bars',
        title: ei.vizTitle ?? 'Your five training zones in beats per minute',
        description: usesKarvonen
          ? (ei.vizDescKarvonen ?? 'Personalised with your resting heart rate (Karvonen method).')
          : (ei.vizDescPct ?? 'Percent of estimated maximum. Add a resting heart rate to personalise these.'),
      },
    );

    const z2 = metrics.find((m) => m.id === 'zone2')!;
    const insights = [
      insight(
        ei.insMaxTpl
          ? tpl(ei.insMaxTpl, { maxHr: Math.round(maxHr), z2: z2.value })
          : `Your estimated maximum is about ${Math.round(maxHr)} bpm. Easy base-building work sits in Zone 2, roughly ${z2.value}.`,
      ),
      usesKarvonen
        ? insight(ei.insKarvonen ?? 'Because you entered a resting heart rate, these zones use the Karvonen method, which measures effort against your heart-rate reserve and so reflects your fitness.', 'positive')
        : insight(ei.insAddRest ?? 'Add your resting heart rate to switch to the Karvonen method, which personalises the zones to your fitness instead of a flat percentage of max.', 'info'),
      insight(
        ei.insSpread ?? 'Max heart rate formulas carry a spread of around ten beats either way. For precise zones, a lab test or a chest-strap monitor beats any formula.',
        'caution',
      ),
    ];

    const decMap: Record<string, string | undefined> = {
      'tdee-calculator': ei.decTdee,
      'move-today-tracker': ei.decMove,
    };

    return successResult({
      hero,
      metrics,
      visualization: zoneLadder,
      insights,
      assumptions: [
        assumption(ei.asmFormula ?? 'Max HR formula', method.value === 'tanaka' ? '208 − 0.7 × age' : '220 − age'),
        assumption(ei.asmZoneMethod ?? 'Zone method', usesKarvonen ? (ei.valKarvonen ?? 'Karvonen (heart-rate reserve)') : (ei.valPctMax ?? 'percent of maximum')),
        ...(usesKarvonen ? [assumption(ei.asmResting ?? 'Resting HR', `${Math.round(restHr)} bpm`)] : []),
      ],
      decisions: decisions([
        toolDecision('Estimate the calories you burn a day', 'tdee-calculator'),
        toolDecision('Log your daily movement habit', 'move-today-tracker'),
      ]).map((d) => {
        const label = d.tool?.slug ? decMap[d.tool.slug] : undefined;
        return label ? { ...d, label } : d;
      }),
      nextQuestions: [
        ei.q1 ?? 'What is my fat-burning heart rate zone?',
        ei.q2 ?? 'How accurate is 220 minus age?',
        ei.q3 ?? 'What is the Karvonen method?',
      ],
      explanation: ei.explanation ??
        'Training zones divide your effort into five bands from easy to all-out, each defined as a range of heart rates. The ranges are built from your maximum heart rate, estimated here from your age. The default 220 minus age is familiar but rough; the Tanaka formula is a little more accurate across ages. If you add a resting heart rate, the calculator switches to the Karvonen method, which sets zones against your heart-rate reserve, the gap between resting and maximum, so they reflect your individual fitness rather than a population average.',
      meta: { maxHr: Math.round(maxHr), karvonen: usesKarvonen },
    });
  },
};
