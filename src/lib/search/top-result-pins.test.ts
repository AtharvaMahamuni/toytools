import { describe, expect, it } from 'vitest';
import { isIndexableToolSlug } from '@data/indexing-allowlist';
import { buildClientIndex } from './index';
import { normalizeQuery, rankEntries } from './rank';

// PR #254 review: pruning terms that sit inside a longer term of the same tool took away the
// exact-phrase tier and changed the top result for these queries. Each is pinned to its top
// result on main so a payload trim cannot move them again.
const PINS: [query: string, slug: string][] = [
  ['developer', 'jwt-decoder'],
  ['html entity', 'character-map'],
  ['color converter', 'color-format-converter'],
  ['checksum', 'file-hash-verifier'],
  ['schedule', 'cron-expression-parser'],
  ['compare', 'csv-diff'],
  ['days calculator', 'date-difference-calculator'],
  ['ramp', 'inclined-plane-calculator'],
  ['fat free mass', 'lean-body-mass-calculator'],
  ['text', 'word-counter'],
  ['habit', 'move-today-tracker'],
  ['random', 'uuid-generator'],
  ['calculate', 'percentage-calculator'],
  ['coin flip', 'probability-calculator'],
  ['url', 'qr-code-generator'],
  ['alphabet', 'random-string-generator'],
  ['capitalize first letter', 'sentence-case-converter'],
  ['url slug', 'slugify-text'],
  ['calorie calculator', 'tdee-calculator'],
  ['diff tool', 'text-compare'],
  ['identifier', 'uuid-generator'],
  ['words', 'word-counter'],
  // PR #256: the five new tools' own terms were trimmed for the search-terms budget. What they
  // kept still lands on them.
  ['css gradient generator', 'css-gradient-generator'],
  ['oklch gradient', 'css-gradient-generator'],
  ['linear gradient generator', 'css-gradient-generator'],
  ['bsa calculator', 'body-surface-area-calculator'],
  ['mosteller formula', 'body-surface-area-calculator'],
  ['du bois bsa', 'body-surface-area-calculator'],
  ['sleep tracker', 'sleep-hours-tracker'],
  ['sleep log', 'sleep-hours-tracker'],
  ['sleep diary', 'sleep-hours-tracker'],
  ['weekly sleep average', 'sleep-hours-tracker'],
  ['cooper test calculator', 'vo2-max-calculator'],
  ['aerobic capacity calculator', 'vo2-max-calculator'],
  ['whr calculator', 'waist-to-hip-ratio-calculator'],
  ['central obesity calculator', 'waist-to-hip-ratio-calculator'],
  ['format sql', 'sql-formatter'],
  ['sql formatter', 'sql-formatter'],
  ['pretty print sql', 'sql-formatter'],
  ['format xml', 'xml-formatter'],
  ['xml formatter', 'xml-formatter'],
  ['xml validator', 'xml-formatter'],
  ['minify css', 'css-minifier'],
  ['css beautifier', 'css-minifier'],
  ['unminify css', 'css-minifier'],
];

describe('top result pins', () => {
  const entries = buildClientIndex().t;
  for (const [query, slug] of PINS.filter(([, s]) => isIndexableToolSlug(s))) {
    it(`"${query}" ranks ${slug} first`, () => {
      expect(rankEntries(entries, normalizeQuery(query), 1)[0]?.s).toBe(slug);
    });
  }
});
