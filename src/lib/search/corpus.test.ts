// Search corpus regression — real queries against the REAL catalog.
//
// rank.test.ts already covers the scoring mechanics thoroughly, but it scores synthetic entries:
// it proves the tiers behave, not that typing "yml to json" on the live site finds the right tool.
// Those are different failures, and only the second one is what a visitor experiences.
//
// This file exists because the search index is close to its payload ceiling (9.6K of a 12K gzip
// budget at 132 tools, measured 2026-08-23) and whoever restructures it — sharding it, trimming
// what each tool contributes, moving ranking off the main thread — needs a way to prove they did
// not quietly break retrieval while shrinking bytes. Every case below is a query whose answer a
// person would recognise as right or wrong, so a regression reads as a regression rather than as a
// number moving.
//
// Adding a case: only pin what you would actually defend in review. A query pinned to a tool that
// merely happens to win today turns a legitimate ranking improvement into a red build.

import { describe, it, expect } from 'vitest';
import { isIndexableToolSlug } from '@data/indexing-allowlist';
import { buildClientIndex } from './index';
import { rankEntries } from './rank';

const index = buildClientIndex();
const top = (query: string, n = 1): string[] =>
  rankEntries(index.t, query, n).map((e) => e.s);
const first = (query: string): string | undefined => top(query)[0];

describe('search corpus', () => {
  it.each([
    ['json formatter online', 'json-formatter'],
    ['ohms law', 'ohms-law-calculator'],
    ['newman projection', 'newman-projection-calculator'],
  ])('%s survives the appended tool-noun or phrase query', (query, slug) => {
    expect(isIndexableToolSlug(slug)).toBe(true);
    expect(first(query)).toBe(slug);
  });

  // ── Formula-shaped queries. These arrive full of punctuation, which is why the query is split
  // on the same boundary the targets are, and why a single letter only matches as a whole word:
  // allowing "r" to prefix-match put every "Remove ..." tool above Ohm's law.
  it('a formula query finds the law it describes', () => {
    expect(first('v = i r')).toBe('ohms-law-calculator');
  });

  it('forgives a single typo without returning random matches for retired tools', () => {
    expect(first('celcius')).toBeUndefined();
    expect(first('newman projction')).toBe('newman-projection-calculator');
  });

  it('returns nothing rather than a wrong answer for a tool we do not have', () => {
    expect(top('free fall', 5)).toEqual([]);
    expect(top('mortgage amortization schedule', 5)).toEqual([]);
  });

  // ── Index integrity. Cheap, and the thing most likely to break during a payload restructure.
  it('every entry can rebuild a URL and carries searchable terms', () => {
    expect(index.t.length).toBeGreaterThan(0);
    for (const e of index.t) {
      expect(e.s, 'slug').toBeTruthy();
      expect(e.n, 'display name').toBeTruthy();
      expect(index.g[e.g], `segment for "${e.s}"`).toBeTruthy();
      expect(index.c[e.c], `category for "${e.s}"`).toBeTruthy();
      expect(Array.isArray(e.k), `terms for "${e.s}"`).toBe(true);
    }
  });

  it('finds every tool by its own exact name', () => {
    // The weakest possible retrieval guarantee, and therefore the one worth pinning: whatever else
    // a restructure changes, a tool must remain reachable by the name shown on its own page.
    const unreachable = index.t.filter((e) => first(e.n) !== e.s);
    expect(unreachable.map((e) => e.s)).toEqual([]);
  });
});
