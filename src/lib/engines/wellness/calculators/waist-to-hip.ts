// Waist-to-hip ratio against the WHO 2008 substantially-increased cuts.
// Men at or above 0.90, women at or above 0.85. The ratio is waist divided by hip.
// A mixed-unit reading is the craft seam in body.ts, not a second result.

import type { WellnessCalculator } from '../types';
import { successResult, card, validationError } from '@lib/results/index';
import { positiveField, selectField } from '../validation';
import { assumption, decisions, insight, toolDecision } from '../story';
import { WHR_CUTOFF, whrAtOrAbove, whrRatio, type WhrSex } from '../body';
import { readClientI18n } from '@lib/i18n/client';

const tpl = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));

const UNITS = ['metric', 'imperial'] as const;
const SEXES = ['male', 'female'] as const;

export const waistToHipCalculator: WellnessCalculator = {
  id: 'waist-to-hip-ratio',
  family: 'body-composition',
  capabilities: { loadExample: true },
  fields: [
    {
      id: 'unit',
      label: 'Units',
      type: 'segmented',
      default: 'metric',
      options: [
        { value: 'metric', label: 'Metric (cm)' },
        { value: 'imperial', label: 'Imperial (in)' },
      ],
    },
    {
      id: 'sex',
      label: 'Sex',
      type: 'segmented',
      default: 'male',
      options: [
        { value: 'male', label: 'Male' },
        { value: 'female', label: 'Female' },
      ],
    },
    {
      id: 'waist',
      label: 'Waist',
      type: 'number',
      default: 80,
      min: 0,
      step: 0.1,
      help: 'Centimetres in metric, inches in imperial. The narrowest part, not the navel.',
    },
    {
      id: 'hip',
      label: 'Hip',
      type: 'number',
      default: 100,
      min: 0,
      step: 0.1,
      help: 'The widest part of the hips, in the same unit as the waist.',
    },
  ],

  calculate(input, opts) {
    const loc = opts?.locale && opts.locale !== 'en' ? opts.locale : '';
    const ei = loc ? (readClientI18n().engine ?? {}) as Record<string, any> : {};

    const unit = selectField(input, 'unit', ei.fieldUnit ?? 'your unit system', UNITS);
    if (!unit.ok) return unit.result;
    const sex = selectField(input, 'sex', ei.fieldSex ?? 'a sex for the cut', SEXES);
    if (!sex.ok) return sex.result;
    const isMetric = unit.value === 'metric';

    const waist = positiveField(input, 'waist', ei.fieldWaist ?? 'waist circumference', { max: isMetric ? 250 : 120 });
    if (!waist.ok) return waist.result;
    const hip = positiveField(input, 'hip', ei.fieldHip ?? 'hip circumference', { max: isMetric ? 250 : 120 });
    if (!hip.ok) return hip.result;

    const min = isMetric ? 15 : 8;
    const unitWord = isMetric ? 'cm' : 'in';
    if (waist.value < min) {
      return validationError(ei.errWaistMinTpl ? tpl(ei.errWaistMinTpl, { min, u: unitWord }) : `Waist must be at least ${min} ${unitWord}.`);
    }
    if (hip.value < min) {
      return validationError(ei.errHipMinTpl ? tpl(ei.errHipMinTpl, { min, u: unitWord }) : `Hip must be at least ${min} ${unitWord}.`);
    }

    const s = sex.value as WhrSex;
    const ratio = whrRatio(waist.value, hip.value);
    const cut = WHR_CUTOFF[s].toFixed(2);
    const high = whrAtOrAbove(s, ratio);
    const band = high
      ? (ei.bandHighTpl ? tpl(ei.bandHighTpl, { cut }) : `At or above ${cut}`)
      : (ei.bandLowTpl ? tpl(ei.bandLowTpl, { cut }) : `Below ${cut}`);
    const shown = whrAtOrAbove(s, Number(ratio.toFixed(2))) === high ? ratio.toFixed(2) : ratio.toFixed(3);

    const hero = card('whr', ei.heroLabel ?? 'Waist to hip ratio', shown, {
      raw: ratio,
      emphasis: 'hero',
      note: band,
    });

    const sexLabel = s === 'male' ? (ei.valMen ?? 'men') : (ei.valWomen ?? 'women');
    const decMap: Record<string, string | undefined> = {
      'bmi-calculator': ei.decBmi,
      'body-fat-calculator': ei.decBodyFat,
      'lean-body-mass-calculator': ei.decLeanMass,
    };

    return successResult({
      hero,
      metrics: [
        card('band', ei.cardBand ?? 'WHO 2008 cut', band, {
          raw: WHR_CUTOFF[s],
          note: s === 'male' ? (ei.noteMen ?? 'Men, 0.90') : (ei.noteWomen ?? 'Women, 0.85'),
        }),
      ],
      insights: [
        insight(
          ei.insSummaryTpl
            ? tpl(ei.insSummaryTpl, { waist: waist.value, hip: hip.value, u: unitWord, ratio: shown, sex: sexLabel, cut })
            : `Waist ${waist.value} ${unitWord} divided by hip ${hip.value} ${unitWord} is ${shown}. The substantially increased cut for ${sexLabel} is ${cut}.`,
        ),
        insight(
          ei.insCaution ?? 'This is a screening cut from the WHO 2008 consultation. It is not a diagnosis of central obesity, and it is not a body-fat measurement.',
          'caution',
        ),
      ],
      assumptions: [
        assumption(ei.asmUnits ?? 'Units', isMetric ? (ei.valCm ?? 'centimetres') : (ei.valIn ?? 'inches')),
        assumption(ei.asmSex ?? 'Sex', s === 'male' ? (ei.valMale ?? 'male') : (ei.valFemale ?? 'female')),
        assumption(ei.asmCut ?? 'Cut', ei.valCutTpl ? tpl(ei.valCutTpl, { cut, sex: sexLabel }) : `WHO 2008, ${cut} for ${sexLabel}`),
      ],
      decisions: decisions([
        toolDecision('Check BMI for the same body', 'bmi-calculator'),
        toolDecision('Estimate body fat from a tape', 'body-fat-calculator'),
        toolDecision('Compare lean mass formulas', 'lean-body-mass-calculator'),
      ]).map((d) => {
        const label = d.tool?.slug ? decMap[d.tool.slug] : undefined;
        return label ? { ...d, label } : d;
      }),
      nextQuestions: [
        ei.q1 ?? 'What is waist to hip ratio?',
        ei.q2 ?? 'What waist to hip ratio is high for men and women?',
        ei.q3 ?? 'Does this calculate waist to height ratio?',
      ],
      explanation: ei.explanation ??
        'Waist-to-hip ratio is the waist circumference divided by the hip circumference. The number has no unit when both tapes use the same unit. The WHO expert consultation of 8 to 11 December 2008 treats 0.90 or higher in men, and 0.85 or higher in women, as substantially increased risk. The page shows that cut beside the ratio. It does not compute waist-to-height ratio, and it does not diagnose central obesity.',
      meta: { ratio, cut: WHR_CUTOFF[s], high },
    });
  },
};
