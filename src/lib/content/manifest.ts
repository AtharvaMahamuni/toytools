// Content Manifest — the canonical, registry-derived list of every indexable surface
// (home, tools, guides, categories, standalone pages). Sitemaps, and future search /
// related-content systems, all derive from this single source rather than maintaining
// their own lists. Pure and build-time; no I/O.

import { tools } from '@data/registry';
import { categories } from '@data/categories';
import { faqsByToolSlug } from '@data/faq-registry';
import {
  isIndexableToolSlug,
  isIndexableGuideSlug,
  isIndexablePageSlug,
} from '@data/indexing-allowlist';
import { withBase, toolPath, categoryPath, guidePath } from '@lib/paths';

// 'page' covers standalone indexable pages that are not derived from the registry (feedback,
// about, privacy, terms, changelog). They are listed here rather than in each consumer so the sitemap,
// IndexNow, and platform health all pick them up from the same place, exactly like a tool.
export type ContentType = 'home' | 'tool' | 'guide' | 'category' | 'page';

/** Standalone indexable pages. Adding one here is what makes it public, so the absences are
 *  deliberate: /search/ and /architecture/ are noindex or excluded, and /settings/ and /offline/
 *  are personal surfaces rather than content. */
const STANDALONE_PAGES: { slug: string; path: string; priority: number; changefreq: string }[] = [
  { slug: 'feedback', path: '/feedback/', priority: 0.6, changefreq: 'monthly' },
  { slug: 'about', path: '/about/', priority: 0.5, changefreq: 'monthly' },
  { slug: 'platform', path: '/platform/', priority: 0.5, changefreq: 'monthly' },
  { slug: 'privacy', path: '/privacy/', priority: 0.4, changefreq: 'yearly' },
  { slug: 'terms', path: '/terms/', priority: 0.3, changefreq: 'yearly' },
  { slug: 'changelog', path: '/changelog/', priority: 0.4, changefreq: 'monthly' },
];

export interface ContentEntry {
  type: ContentType;
  slug: string;
  /** Site-relative URL (base-prefixed, trailing slash). Wrap with Astro.site for absolute. */
  url: string;
  categorySlug?: string;
  engine?: string;
  relatedTools?: string[];
  guideExists?: boolean;
  faqExists?: boolean;
  updatedAt?: string;
  noindex?: boolean;
  priority: number;
  changefreq: string;
}

function segmentOf(categorySlug: string): string {
  return categories.find(c => c.slug === categorySlug)?.segment ?? categorySlug;
}

/**
 * Latest valid W3C (YYYY-MM-DD) date among a set of tools. ISO dates sort lexicographically =
 * chronologically, so the max is the freshest. Lets home/category/guide entries derive a real
 * <lastmod> that advances whenever any underlying tool changes — a recrawl signal with zero manual
 * upkeep (adding or updating a tool bumps its category's and the home page's lastmod automatically).
 */
function latestUpdatedAt(list: { updatedAt?: string }[]): string | undefined {
  const dates = list
    .map(t => t.updatedAt)
    .filter((d): d is string => !!d && /^\d{4}-\d{2}-\d{2}$/.test(d));
  return dates.length ? dates.sort().at(-1) : undefined;
}

export function buildContentManifest(): ContentEntry[] {
  const entries: ContentEntry[] = [];

  // Home — lastmod tracks the freshest tool so the root recrawls when anything ships or changes.
  entries.push({
    type: 'home',
    slug: '',
    url: withBase('/'),
    updatedAt: latestUpdatedAt(tools),
    priority: 1.0,
    changefreq: 'daily',
  });

  // Categories — lastmod is the freshest tool in the category (advances as its tools evolve).
  for (const c of categories) {
    entries.push({
      type: 'category',
      slug: c.slug,
      url: categoryPath(c),
      categorySlug: c.slug,
      updatedAt: latestUpdatedAt(tools.filter(t => t.categorySlug === c.slug)),
      noindex: true,
      priority: 0.8,
      changefreq: 'weekly',
    });
  }

  // Tools (+ their guides). FAQ content lives ON the tool page (no standalone faq pages;
  // old /faq/ URLs serve redirect stubs via src/data/faq-redirects.ts — never in sitemaps).
  for (const t of tools) {
    const tUrl = toolPath({ slug: t.slug, segment: segmentOf(t.categorySlug) });
    entries.push({
      type: 'tool',
      slug: t.slug,
      url: tUrl,
      categorySlug: t.categorySlug,
      engine: t.engine,
      relatedTools: t.relatedTools ?? [],
      guideExists: t.guide !== undefined,
      faqExists: (faqsByToolSlug[t.slug]?.length ?? 0) > 0,
      updatedAt: t.updatedAt,
      ...(t.deprecatedTo || !isIndexableToolSlug(t.slug) ? { noindex: true } : {}),
      priority: 0.9,
      changefreq: 'monthly',
    });

    if (t.guide) {
      const gUrl = guidePath(t.guide);
      entries.push({
        type: 'guide',
        slug: t.guide.slug,
        url: gUrl,
        categorySlug: t.categorySlug,
        // The guide's own date, ISO 8601 since 2026-08-17 (validate-registry enforces it). Using the
        // tool's date made a guide rewrite bump the tool's updatedAt just to move this lastmod, so
        // the tool page and its category claimed a change that was not there (fixed in beta-v12.4.0).
        updatedAt: t.guide.updatedAt,
        ...(!isIndexableGuideSlug(t.guide.slug) ? { noindex: true } : {}),
        priority: 0.7,
        changefreq: 'monthly',
      });
    }
  }

  // Standalone pages. lastmod tracks the freshest tool: /feedback/ describes what the site
  // builds and links every category, so it genuinely is stale whenever the catalogue moves.
  for (const page of STANDALONE_PAGES) {
    entries.push({
      type: 'page',
      slug: page.slug,
      url: withBase(page.path),
      updatedAt: latestUpdatedAt(tools),
      ...(!isIndexablePageSlug(page.slug) ? { noindex: true } : {}),
      priority: page.priority,
      changefreq: page.changefreq,
    });
  }

  // The /{lang}/ landing stubs used to be omitted here on purpose. They have since been deleted
  // outright: noindex plus unlinked from anywhere on the site meant nobody could reach them and
  // nothing could rank them.

  return entries;
}

/** Convenience: all entries of a single type (used by per-bucket sitemaps). */
export function contentByType(type: ContentType): ContentEntry[] {
  return buildContentManifest().filter(e => e.type === type);
}
