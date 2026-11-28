import { afterEach, describe, expect, it, vi } from 'vitest';
import * as clientMod from './client';
import { runFinance } from '@lib/engines/finance/registry';
import { runWellness } from '@lib/engines/wellness/registry';
import { runDateTime } from '@lib/engines/datetime/registry';
import {
  detectEncoding,
  encodingMeta,
  recoverEncoding,
  validateEncoding,
} from '@lib/engines/encoding/registry';
import { runStructuredData } from '@lib/engines/structured-data/registry';
import { runGeneration } from '@lib/generation/registry';
import { textHandoff } from '@lib/text/handoff';
import { analyzeText } from '@lib/text/analysis';
import { textNotice } from '@lib/text/notice';

import { pack as ciEs } from '../../tools/finance/compound-interest-calculator/i18n/es';
import { pack as loanEs } from '../../tools/finance/loan-calculator/i18n/es';
import { pack as sipEs } from '../../tools/finance/sip-calculator/i18n/es';
import { pack as roiEs } from '../../tools/finance/roi-calculator/i18n/es';
import { pack as infEs } from '../../tools/finance/inflation-calculator/i18n/es';
import { pack as savEs } from '../../tools/finance/savings-goal-calculator/i18n/es';
import { pack as cagrEs } from '../../tools/finance/cagr-calculator/i18n/es';
import { pack as billEs } from '../../tools/finance/split-bill/i18n/es';

import { pack as cdEs } from '../../tools/health/calorie-deficit-calculator/i18n/es';
import { pack as macroEs } from '../../tools/health/macro-calculator/i18n/es';
import { pack as bfEs } from '../../tools/health/body-fat-calculator/i18n/es';
import { pack as iwEs } from '../../tools/health/ideal-weight-calculator/i18n/es';
import { pack as piEs } from '../../tools/health/protein-intake-calculator/i18n/es';

import { pack as sleepEs } from '../../tools/datetime/sleep-cycle-calculator/i18n/es';
import { pack as tzEs } from '../../tools/datetime/timezone-converter/i18n/es';

import { pack as romanEs } from '../../tools/number/roman-numeral-converter/i18n/es';
import { pack as binEs } from '../../tools/number/binary-converter/i18n/es';
import { pack as c2jEs } from '../../tools/developer-utilities/csv-to-json-converter/i18n/es';
import { pack as jtcEs } from '../../tools/developer-utilities/json-to-csv-converter/i18n/es';

import { pack as revEs } from '../../tools/text/reverse-text/i18n/es';
import { pack as resEs } from '../../tools/text/remove-extra-spaces/i18n/es';
import { pack as rdlEs } from '../../tools/text/remove-duplicate-lines/i18n/es';

import { pack as efEs } from '../../tools/finance/emergency-fund-calculator/i18n/es';
import { pack as r72Es } from '../../tools/finance/rule-of-72-calculator/i18n/es';
import { pack as ovEs } from '../../tools/health/ovulation-calculator/i18n/es';
import { pack as pregEs } from '../../tools/health/pregnancy-due-date-calculator/i18n/es';
import { pack as cronEs } from '../../tools/datetime/cron-expression-parser/i18n/es';
import { pack as coinEs } from '../../tools/generate/coin-flipper/i18n/es';
import { pack as diceEs } from '../../tools/generate/dice-roller/i18n/es';
import { pack as choiceEs } from '../../tools/generate/random-choice-picker/i18n/es';
import { pack as nameEs } from '../../tools/generate/random-name-picker/i18n/es';
import { pack as rstrEs } from '../../tools/generate/random-string-generator/i18n/es';
import { pack as hrzEs } from '../../tools/health/heart-rate-zone-calculator/i18n/es';
import { pack as lbmEs } from '../../tools/health/lean-body-mass-calculator/i18n/es';
import { pack as ormEs } from '../../tools/health/one-rep-max-calculator/i18n/es';
import { pack as rpEs } from '../../tools/health/running-pace-calculator/i18n/es';
import { pack as vo2Es } from '../../tools/health/vo2-max-calculator/i18n/es';
import { pack as whrEs } from '../../tools/health/waist-to-hip-ratio-calculator/i18n/es';
import { pack as bsaEs } from '../../tools/health/body-surface-area-calculator/i18n/es';
import { pack as btxtEs } from '../../tools/developer-utilities/binary-text-converter/i18n/es';
import { pack as hexEs } from '../../tools/developer-utilities/hex-encoder-decoder/i18n/es';
import { pack as rot13Es } from '../../tools/developer-utilities/rot13-encoder-decoder/i18n/es';
import { pack as punyEs } from '../../tools/developer-utilities/punycode-converter/i18n/es';
import { pack as jescEs } from '../../tools/developer-utilities/json-escape/i18n/es';
import { pack as numwEs } from '../../tools/number/number-to-words/i18n/es';
import { pack as wordEs } from '../../tools/text/word-counter/i18n/es';
import { pack as paraEs } from '../../tools/text/paragraph-counter/i18n/es';
import { pack as sentEs } from '../../tools/text/sentence-counter/i18n/es';

let activeUi: Record<string, any> = {};

function usePack(pack: { ui?: Record<string, any> }) {
  activeUi = pack.ui ?? {};
  vi.spyOn(clientMod, 'readClientI18n').mockImplementation(() => activeUi);
  vi.spyOn(clientMod, 'clientStr').mockImplementation((key: string, fallback: string) => {
    const v = activeUi[key];
    return typeof v === 'string' && v.length > 0 ? v : fallback;
  });
}

function assertNoTemplateLeaks(value: unknown) {
  const s = JSON.stringify(value);
  expect(s).not.toMatch(/\{[a-zA-Z0-9_]+\}/);
}

afterEach(() => {
  vi.restoreAllMocks();
  activeUi = {};
});

describe('localized Phase 3 client engine coverage and template parity', () => {
  it('runs all 8 Finance calculators with Spanish pack UI without placeholder leaks', () => {
    const opts = { currency: 'USD' as const, locale: 'es' };

    usePack(ciEs);
    assertNoTemplateLeaks(runFinance('compound-interest', { principal: 10000, monthly: 200, rate: 7, years: 10, frequency: 12 }, opts));
    assertNoTemplateLeaks(runFinance('compound-interest', { principal: 10000, monthly: 0, rate: 0, years: 5, frequency: 1 }, opts));
    assertNoTemplateLeaks(runFinance('compound-interest', { principal: '', monthly: 0, rate: 5, years: 5, frequency: 12 }, opts));
    assertNoTemplateLeaks(runFinance('compound-interest', { principal: -10, monthly: 0, rate: 5, years: 5, frequency: 12 }, opts));

    usePack(loanEs);
    assertNoTemplateLeaks(runFinance('loan', { amount: 25000, rate: 6.5, years: 5 }, opts));
    assertNoTemplateLeaks(runFinance('loan', { amount: 10000, rate: 0, years: 3 }, opts));
    assertNoTemplateLeaks(runFinance('loan', { amount: 0, rate: 5, years: 5 }, opts));

    usePack(sipEs);
    assertNoTemplateLeaks(runFinance('sip', { monthly: 500, rate: 12, years: 10 }, opts));
    assertNoTemplateLeaks(runFinance('sip', { monthly: 0, rate: 12, years: 10 }, opts));

    usePack(roiEs);
    assertNoTemplateLeaks(runFinance('roi', { invested: 5000, returned: 7500, years: 3 }, opts));
    assertNoTemplateLeaks(runFinance('roi', { invested: 5000, returned: 4000, years: 0 }, opts));
    assertNoTemplateLeaks(runFinance('roi', { invested: 0, returned: 5000, years: 1 }, opts));

    usePack(infEs);
    assertNoTemplateLeaks(runFinance('inflation', { amount: 1000, rate: 3, years: 10 }, opts));

    usePack(savEs);
    assertNoTemplateLeaks(runFinance('savings-goal', { goal: 20000, current: 2000, rate: 4, years: 5 }, opts));
    assertNoTemplateLeaks(runFinance('savings-goal', { goal: 1000, current: 5000, rate: 4, years: 5 }, opts));

    usePack(cagrEs);
    assertNoTemplateLeaks(runFinance('cagr', { begin: 1000, end: 2500, years: 5 }, opts));
    assertNoTemplateLeaks(runFinance('cagr', { begin: 2500, end: 1500, years: 5 }, opts));
    assertNoTemplateLeaks(runFinance('cagr', { begin: 0, end: 100, years: 5 }, opts));

    usePack(billEs);
    assertNoTemplateLeaks(runFinance('split-bill', { bill: 120, tip: 15, people: 4 }, opts));
    assertNoTemplateLeaks(runFinance('split-bill', { bill: 0, tip: 10, people: 2 }, opts));
  });

  it('runs all 5 Wellness Phase 3 calculators with localized UI', () => {
    usePack(cdEs);
    assertNoTemplateLeaks(runWellness('calorie-deficit', { unit: 'metric', sex: 'male', age: 30, weight: 80, height: 175, activity: 'moderate', rate: '0.5', goal: 72 }, {}));
    assertNoTemplateLeaks(runWellness('calorie-deficit', { unit: 'imperial', sex: 'female', age: 30, weight: 150, height: 65, activity: 'light', rate: '1', goal: 135 }, {}));
    assertNoTemplateLeaks(runWellness('calorie-deficit', { unit: 'metric', sex: 'male', age: 30, weight: 0, height: 175, activity: 'moderate', rate: '0.5' }, {}));
    assertNoTemplateLeaks(runWellness('calorie-deficit', { unit: 'metric', sex: 'male', age: 30, weight: 80, height: 0, activity: 'moderate', rate: '0.5' }, {}));
    assertNoTemplateLeaks(runWellness('calorie-deficit', { unit: 'metric', sex: 'male', age: 5, weight: 80, height: 175, activity: 'moderate', rate: '0.5' }, {}));

    usePack(macroEs);
    assertNoTemplateLeaks(runWellness('macro', { calories: 2200, diet: 'high-protein' }, {}));
    assertNoTemplateLeaks(runWellness('macro', { calories: 0, diet: 'balanced' }, {}));

    usePack(bfEs);
    assertNoTemplateLeaks(runWellness('body-fat', { unit: 'metric', sex: 'female', height: 165, neck: 33, waist: 72, hip: 96, weight: 62 }, {}));
    assertNoTemplateLeaks(runWellness('body-fat', { unit: 'imperial', sex: 'male', height: 70, neck: 15, waist: 34, weight: 180 }, {}));
    assertNoTemplateLeaks(runWellness('body-fat', { unit: 'metric', sex: 'male', height: 175, neck: 42, waist: 38 }, {}));

    usePack(iwEs);
    assertNoTemplateLeaks(runWellness('ideal-weight', { unit: 'metric', sex: 'male', height: 175 }, {}));
    assertNoTemplateLeaks(runWellness('ideal-weight', { unit: 'imperial', sex: 'female', height: 65 }, {}));
    assertNoTemplateLeaks(runWellness('ideal-weight', { unit: 'metric', sex: 'male', height: 0 }, {}));

    usePack(piEs);
    assertNoTemplateLeaks(runWellness('protein-intake', { unit: 'metric', weight: 75, goal: 'strength', meals: 4 }, {}));
    assertNoTemplateLeaks(runWellness('protein-intake', { unit: 'imperial', weight: 160, goal: 'fat-loss', meals: 3 }, {}));
    assertNoTemplateLeaks(runWellness('protein-intake', { unit: 'metric', weight: 0, goal: 'sedentary', meals: 3 }, {}));
  });

  it('runs Sleep Cycle and Timezone calculators across DST and edge states with localized UI', () => {
    usePack(sleepEs);
    assertNoTemplateLeaks(runDateTime('sleep', { direction: 'wake', time: '07:00', latency: 15, cycle: 90 }, {}));
    assertNoTemplateLeaks(runDateTime('sleep', { direction: 'sleep', time: '23:00', latency: 0, cycle: 90 }, {}));
    assertNoTemplateLeaks(runDateTime('sleep', { direction: 'wake', time: 'invalid', latency: 15, cycle: 90 }, {}));
    assertNoTemplateLeaks(runDateTime('sleep', { direction: 'wake', time: '07:00', latency: 15.5, cycle: 90 }, {}));
    assertNoTemplateLeaks(runDateTime('sleep', { direction: 'wake', time: '07:00', latency: 15, cycle: 200 }, {}));

    usePack(tzEs);
    assertNoTemplateLeaks(runDateTime('timezone', { datetime: '2026-07-08T09:00', fromZone: 'America/New_York', toZone: 'Asia/Tokyo' }, {}));
    assertNoTemplateLeaks(runDateTime('timezone', { datetime: '2026-07-08T22:00', fromZone: 'Asia/Tokyo', toZone: 'America/New_York' }, {}));
    assertNoTemplateLeaks(runDateTime('timezone', { datetime: '2026-03-08T02:30', fromZone: 'America/New_York', toZone: 'UTC' }, {}));
    assertNoTemplateLeaks(runDateTime('timezone', { datetime: '2026-11-01T01:30', fromZone: 'America/New_York', toZone: 'Europe/London' }, {}));
    assertNoTemplateLeaks(runDateTime('timezone', { datetime: '2026-07-08T09:00', fromZone: 'Invalid/Zone', toZone: 'UTC' }, {}));
  });

  it('runs Roman, Binary, CSV/JSON, and Text Handoff localized branches', async () => {
    usePack(romanEs);
    expect(detectEncoding('roman', '1999').label).toBe('Número');
    expect(detectEncoding('roman', 'MCMXCIX').label).toBe('Número romano');
    expect(validateEncoding('roman', 'encode', '0').message).toContain('cero');
    expect(validateEncoding('roman', 'encode', '-5').message).toContain('negativo');
    expect(validateEncoding('roman', 'encode', '5000').message).toContain('5000');
    expect(validateEncoding('roman', 'decode', 'IIII').severity).toBe('warning');
    expect(validateEncoding('roman', 'decode', 'ABC').ok).toBe(false);
    expect(encodingMeta('roman', '1999', 'MCMXCIX', 'encode').length).toBeGreaterThan(0);
    assertNoTemplateLeaks(recoverEncoding('roman', 'decode', 'IIII'));

    usePack(binEs);
    expect(detectEncoding('number-base', '0b1010').label).toBe('Binario');
    expect(detectEncoding('number-base', '42').label).toBe('Número');
    expect(validateEncoding('number-base', 'decode', '102').ok).toBe(false);
    expect(validateEncoding('number-base', 'encode', 'abc').ok).toBe(false);
    expect(encodingMeta('number-base', '42', '101010', 'encode').length).toBe(4);
    assertNoTemplateLeaks(recoverEncoding('number-base', 'decode', '0b1010_1100'));

    usePack(c2jEs);
    expect((await runStructuredData('csv-to-json', '"unclosed')).ok).toBe(false);
    expect((await runStructuredData('csv-to-json', 'name,age')).error).toContain('datos');

    usePack(jtcEs);
    expect((await runStructuredData('json-to-csv', '{"a":1}')).error).toContain('array');
    expect((await runStructuredData('json-to-csv', '[]')).error).toContain('vacío');

    usePack(revEs);
    assertNoTemplateLeaks(textHandoff('reverseText', 'a\nb', 'b\na'));

    usePack(resEs);
    assertNoTemplateLeaks(textHandoff('removeExtraSpaces', ' a   b ', ' a b '));

    usePack(rdlEs);
    assertNoTemplateLeaks(textHandoff('removeDuplicateLines', 'Foo \nFoo\nfoo', 'Foo \nFoo\nfoo'));
  });
});

describe('localized Phase 4 client engine coverage and template parity', () => {
  it('runs Emergency Fund and Rule of 72 finance calculators with Spanish pack UI', () => {
    const opts = { currency: 'USD' as const, locale: 'es' };

    usePack(efEs);
    assertNoTemplateLeaks(runFinance('emergency-fund', { expenses: 3000, months: 6, saved: 5000 }, opts));
    assertNoTemplateLeaks(runFinance('emergency-fund', { expenses: 3000, months: 6, saved: 20000 }, opts));
    assertNoTemplateLeaks(runFinance('emergency-fund', { expenses: 3000, months: 6, saved: 0 }, opts));
    assertNoTemplateLeaks(runFinance('emergency-fund', { expenses: 0, months: 6, saved: 0 }, opts));

    usePack(r72Es);
    assertNoTemplateLeaks(runFinance('rule-of-72', { rate: 8 }, opts));
    assertNoTemplateLeaks(runFinance('rule-of-72', { rate: 0.5 }, opts));
    assertNoTemplateLeaks(runFinance('rule-of-72', { rate: 30 }, opts));
    assertNoTemplateLeaks(runFinance('rule-of-72', { rate: 0 }, opts));
  });

  it('runs Ovulation, Pregnancy, and Cron datetime calculators with Spanish pack UI', () => {
    const opts = { locale: 'es' };

    usePack(ovEs);
    assertNoTemplateLeaks(runDateTime('ovulation', { lmp: '2026-10-01', cycle: 28, luteal: 14, asOf: '2026-10-12' }, opts));
    assertNoTemplateLeaks(runDateTime('ovulation', { lmp: '2026-10-01', cycle: 30, luteal: 14, asOf: '2026-10-01' }, opts));
    assertNoTemplateLeaks(runDateTime('ovulation', { lmp: '2026-10-01', cycle: 18, luteal: 14, asOf: '2026-10-12' }, opts));
    assertNoTemplateLeaks(runDateTime('ovulation', { lmp: '', cycle: 28, luteal: 14 }, opts));

    usePack(pregEs);
    assertNoTemplateLeaks(runDateTime('pregnancy', { lmp: '2026-08-01', cycle: 28, asOf: '2026-10-15' }, opts));
    assertNoTemplateLeaks(runDateTime('pregnancy', { lmp: '2026-08-01', cycle: 32, asOf: '2026-11-28' }, opts));
    assertNoTemplateLeaks(runDateTime('pregnancy', { lmp: '', cycle: 28 }, opts));

    usePack(cronEs);
    for (const expr of [
      '',
      'bad expr',
      '* * * * *',
      '0 * * * *',
      '30 14 * * *',
      '*/5 * * * *',
      '0 */2 * * 1-5',
      '15 9 1 * *',
      '0 0 1 1 0',
      '@daily',
      '60 * * * *',
    ]) {
      assertNoTemplateLeaks(runDateTime('cron', { expression: expr }, opts));
    }
  });

  it('runs all 5 Phase 4 generators with Spanish pack UI', () => {
    usePack(coinEs);
    assertNoTemplateLeaks(runGeneration('coin-flip', { flips: 1, faces: 'heads-tails' }));
    assertNoTemplateLeaks(runGeneration('coin-flip', { flips: 5, faces: 'yes-no' }));

    usePack(diceEs);
    assertNoTemplateLeaks(runGeneration('dice', { notation: '2d6+3', rolls: 1, breakdown: true }));
    assertNoTemplateLeaks(runGeneration('dice', { notation: '1d20', rolls: 3, breakdown: false }));
    assertNoTemplateLeaks(runGeneration('dice', { notation: 'invalid', rolls: 1, breakdown: true }));

    usePack(choiceEs);
    assertNoTemplateLeaks(runGeneration('choice-picker', { options: 'A\nB\nC', mode: 'unique', count: 2 }));
    assertNoTemplateLeaks(runGeneration('choice-picker', { options: 'A\nA\nB', mode: 'repeat', count: 2 }));
    assertNoTemplateLeaks(runGeneration('choice-picker', { options: '', mode: 'unique', count: 1 }));

    usePack(nameEs);
    assertNoTemplateLeaks(runGeneration('name-picker', { names: 'Ana\nLuis\nMarta', count: 2, unique: true }));
    assertNoTemplateLeaks(runGeneration('name-picker', { names: 'Ana\nAna', count: 2, unique: false }));
    assertNoTemplateLeaks(runGeneration('name-picker', { names: '', count: 1, unique: true }));

    usePack(rstrEs);
    assertNoTemplateLeaks(runGeneration('random-string', { length: 16, uppercase: true, lowercase: true, numbers: true, symbols: true }));
    assertNoTemplateLeaks(runGeneration('random-string', { length: 8, uppercase: false, lowercase: false, numbers: false, symbols: false, custom: '' }));
  });

  it('runs all 7 Wellness Phase 4 calculators with Spanish pack UI', () => {
    const opts = { locale: 'es' };

    usePack(hrzEs);
    assertNoTemplateLeaks(runWellness('heart-rate-zones', { age: 35, method: 'tanaka', resting: 58 }, opts));
    assertNoTemplateLeaks(runWellness('heart-rate-zones', { age: 35, method: 'simple', resting: 0 }, opts));
    assertNoTemplateLeaks(runWellness('heart-rate-zones', { age: 35, method: 'simple', resting: 195 }, opts));

    usePack(lbmEs);
    assertNoTemplateLeaks(runWellness('lean-body-mass', { unit: 'metric', sex: 'male', weight: 80, height: 180 }, opts));
    assertNoTemplateLeaks(runWellness('lean-body-mass', { unit: 'metric', sex: 'female', weight: 220, height: 155 }, opts));
    assertNoTemplateLeaks(runWellness('lean-body-mass', { unit: 'metric', sex: 'male', weight: 80, height: 1.8 }, opts));
    assertNoTemplateLeaks(runWellness('lean-body-mass', { unit: 'imperial', sex: 'female', weight: 150, height: 5.5 }, opts));

    usePack(ormEs);
    assertNoTemplateLeaks(runWellness('one-rep-max', { unit: 'kg', weight: 100, reps: 5 }, opts));
    assertNoTemplateLeaks(runWellness('one-rep-max', { unit: 'kg', weight: 140, reps: 1 }, opts));
    assertNoTemplateLeaks(runWellness('one-rep-max', { unit: 'lb', weight: 185, reps: 12 }, opts));

    usePack(rpEs);
    assertNoTemplateLeaks(runWellness('running-pace', { unit: 'km', distance: 5, hours: 0, minutes: 25, seconds: 0 }, opts));
    assertNoTemplateLeaks(runWellness('running-pace', { unit: 'mi', distance: 6.2, hours: 0, minutes: 50, seconds: 0 }, opts));

    usePack(vo2Es);
    assertNoTemplateLeaks(runWellness('vo2-max', { unit: 'km', distance: 2.4, age: 30, resting: 60 }, opts));
    assertNoTemplateLeaks(runWellness('vo2-max', { unit: 'km', age: 30, resting: 60 }, opts));
    assertNoTemplateLeaks(runWellness('vo2-max', { unit: 'km', distance: 2400 }, opts));

    usePack(whrEs);
    assertNoTemplateLeaks(runWellness('waist-to-hip-ratio', { unit: 'metric', sex: 'male', waist: 80, hip: 100 }, opts));
    assertNoTemplateLeaks(runWellness('waist-to-hip-ratio', { unit: 'imperial', sex: 'female', waist: 34, hip: 38 }, opts));

    usePack(bsaEs);
    assertNoTemplateLeaks(runWellness('body-surface-area', { unit: 'metric', height: 175, weight: 70 }, opts));
    assertNoTemplateLeaks(runWellness('body-surface-area', { unit: 'metric', height: 1.75, weight: 70 }, opts));
  });

  it('runs all 6 Phase 4 encoding engines and textNotice with Spanish pack UI', () => {
    usePack(btxtEs);
    assertNoTemplateLeaks(detectEncoding('binary', '01001000 01101001'));
    assertNoTemplateLeaks(validateEncoding('binary', 'decode', '0102'));
    assertNoTemplateLeaks(validateEncoding('binary', 'decode', '0101'));
    assertNoTemplateLeaks(encodingMeta('binary', 'Hi', '01001000 01101001', 'encode'));
    assertNoTemplateLeaks(recoverEncoding('binary', 'decode', '0b01001000'));

    usePack(hexEs);
    assertNoTemplateLeaks(detectEncoding('hex', '48 69'));
    assertNoTemplateLeaks(validateEncoding('hex', 'decode', '48GG'));
    assertNoTemplateLeaks(validateEncoding('hex', 'decode', '486'));
    assertNoTemplateLeaks(encodingMeta('hex', 'Hi', '48 69', 'encode'));
    assertNoTemplateLeaks(recoverEncoding('hex', 'decode', '0x48:69'));

    usePack(rot13Es);
    assertNoTemplateLeaks(detectEncoding('rot13', 'Hello!'));
    assertNoTemplateLeaks(encodingMeta('rot13', 'Hello 123', 'Uryyb 123', 'encode'));

    usePack(punyEs);
    assertNoTemplateLeaks(detectEncoding('punycode', 'münchen.de'));
    assertNoTemplateLeaks(validateEncoding('punycode', 'decode', 'xn--invalid---zzz'));
    assertNoTemplateLeaks(recoverEncoding('punycode', 'decode', 'mnchen-3ya'));

    usePack(jescEs);
    assertNoTemplateLeaks(detectEncoding('json-escape', '"hello\\nworld"'));
    assertNoTemplateLeaks(validateEncoding('json-escape', 'decode', 'bad"quote'));
    assertNoTemplateLeaks(encodingMeta('json-escape', 'a\nb', 'a\\nb', 'encode'));
    assertNoTemplateLeaks(recoverEncoding('json-escape', 'decode', 'line1\nline2'));

    usePack(numwEs);
    assertNoTemplateLeaks(detectEncoding('number-words', '4213'));
    assertNoTemplateLeaks(detectEncoding('number-words', 'twenty-one'));
    assertNoTemplateLeaks(validateEncoding('number-words', 'encode', '$4,213'));
    assertNoTemplateLeaks(encodingMeta('number-words', '42', 'forty-two', 'encode'));
    assertNoTemplateLeaks(recoverEncoding('number-words', 'encode', '$4,213'));

    usePack(wordEs);
    const sample = 'Line one.   \n\tDr. Smith runs.\n\nSecond paragraph!';
    const an = analyzeText(sample);
    for (const id of ['space-counter', 'letter-counter', 'character-counter', 'line-counter', 'word-frequency-counter', 'reading-time-calculator'] as const) {
      assertNoTemplateLeaks(textNotice(id, sample, an));
    }
    usePack(paraEs);
    assertNoTemplateLeaks(textNotice('paragraph-counter', 'Line one\nLine two', analyzeText('Line one\nLine two')));
    usePack(sentEs);
    assertNoTemplateLeaks(textNotice('sentence-counter', 'Dr. Smith went home.', analyzeText('Dr. Smith went home.')));
  });
});
