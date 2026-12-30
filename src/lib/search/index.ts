// Search index builders. Two shapes over one catalog:
//
//   buildSearchIndex()  — the full architectural document set (every field, human sized names).
//                         Consumed by scripts/platform-health.ts for coverage reporting.
//   buildClientIndex()  — the full compact catalog, including per-tool terms. Tests and the
//                         in-process ranker use this. It is not what the browser fetches.
//   buildCatalogWire()  — slug, interned ids, and a display name only when it is not the
//                         title-cased slug. Served as dist/search-index.json; the client rebuilds
//                         omitted names with nameFromSlug() in ./types.
//   buildSearchTerms()  — the term lists, one array per catalog entry, same order. Served as
//                         dist/search-terms.json and fetched only when names do not answer.
//
// Both are derived from the registry, so neither can drift from the catalog.

import { getAllMetadata } from '@data/metadata';
import { tools } from '@data/registry';
import { categories } from '@data/categories';
import { isIndexableToolSlug } from '@data/indexing-allowlist';
import { searchAliases } from '@data/search-aliases';
import { withBase } from '@lib/paths';
import {
  nameFromSlug,
  type CatalogWire,
  type CatalogWireEntry,
  type ClientIndex,
  type SearchEntry,
} from './types';

export interface SearchDocument {
  slug: string;
  title: string;
  description: string;
  category: string;
  engine: string;
  keywords: string[];
}

/**
 * Build the flat, serializable search index over every registered tool. Keywords merge
 * the tool's explicit keywords with its tags so a future index has everything it needs.
 */
export function buildSearchIndex(): SearchDocument[] {
  return getAllMetadata().map(m => ({
    slug: m.slug,
    title: m.name,
    description: m.description,
    category: m.category,
    engine: m.engine,
    keywords: [...new Set([...m.keywords, ...m.tags])],
  }));
}

/**
 * The compact client index. Single-letter fields because this is a wire format, not an authored
 * one: at 114 tools the difference between this and the document shape above is several kilobytes
 * over the network, and it is fetched on a user interaction where latency is visible.
 *
 * Two things are deliberately NOT stored per entry:
 *   - the URL, because it is exactly `${base}/tool/${segment}/${slug}/` and storing it would
 *     repeat the slug in every record;
 *   - the category and segment strings, which are interned into the shared tables below because
 *     114 entries share 11 categories.
 *
 * The shape and entryUrl() live in ./types, which imports nothing, so the browser can use them
 * without pulling the registry into a chunk meant to be a few kilobytes.
 */
export type { SearchEntry, ClientIndex, CatalogWire, CatalogWireEntry } from './types';
export { entryUrl, entryCategory, nameFromSlug, entryName, hydrateCatalogWire } from './types';

export function buildClientIndex(): ClientIndex {
  const segmentOf = new Map(categories.map(c => [c.slug, c.segment]));
  const categoryNameOf = new Map(categories.map(c => [c.slug, c.name]));

  const segments: string[] = [];
  const categoryNames: string[] = [];
  const intern = (table: string[], value: string): number => {
    const at = table.indexOf(value);
    if (at !== -1) return at;
    table.push(value);
    return table.length - 1;
  };

  const entries = tools
    .filter((tool) => isIndexableToolSlug(tool.slug))
    .map((tool): SearchEntry => {
      const segment = segmentOf.get(tool.categorySlug) ?? tool.categorySlug;
      const categoryName = categoryNameOf.get(tool.categorySlug) ?? tool.categorySlug;
      const lowerName = tool.name.toLowerCase();

      const terms = new Set<string>();
      const add = (value?: string) => {
        const v = (value ?? '').trim().toLowerCase();
        // A term the name already contains can never outscore matching the name itself,
        // so carrying it would be pure payload.
        if (v && !lowerName.includes(v)) terms.add(v);
      };

      tool.tags.forEach(add);
      (tool.keywords ?? []).forEach(add);
      (searchAliases[tool.slug] ?? []).forEach(add);
      add(tool.family);
      // The category display name stays on the interned `c` table. The palette appends it
      // when ranking (`categorySearchTerm`) so search-terms.json does not repeat it.

      return {
        s: tool.slug,
        n: tool.name,
        g: intern(segments, segment),
        c: intern(categoryNames, categoryName),
        k: [...terms].sort(),
      };
    })
    .sort((a, b) => a.n.localeCompare(b.n));

  // withBase('/') is '/' locally and '/toytools/' under a base path; the client wants the prefix
  // with no trailing slash so it can concatenate directly.
  return { b: withBase('/').replace(/\/$/, ''), g: segments, c: categoryNames, t: entries };
}

/**
 * The always-fetched half of the catalog. Terms are the part that grows with every alias, so
 * they ride in buildSearchTerms() and the browser fetches them only when a query is not already
 * a tool name. Omitting `k` here (rather than sending empty arrays) is the whole saving.
 */
export function buildCatalogWire(): CatalogWire {
  const full = buildClientIndex();
  return {
    b: full.b,
    g: full.g,
    c: full.c,
    // Drop `n` when the slug already determines it. Measured on 2026-11-09: this cut the wire
    // from 13,597 B raw to ~10.2 KB and left room for three more name-catalog entries without
    // raising the ratchet in rank.test.ts.
    t: full.t.map(({ s, n, g, c }) => {
      const entry: CatalogWireEntry = { s, g, c };
      if (n !== nameFromSlug(s)) entry.n = n;
      return entry;
    }),
  };
}

/** Term lists aligned with buildCatalogWire().t. An empty list is a tool whose name is enough. */
export function buildSearchTerms(): string[][] {
  return buildClientIndex().t.map((entry) => entry.k);
}
