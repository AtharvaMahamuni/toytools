import { tools } from '@data/registry';
import { categories } from '@data/categories';
import {
  toolRedirects,
  toolsPrefixRedirects,
  categoryRedirects,
  categoriesPrefixRedirects,
} from '@data/tool-redirects';
import { guideRedirects } from '@data/guide-redirects';
import { faqRedirects } from '@data/faq-redirects';
import { sitemapRedirects, SITEMAP_STUB_TARGET } from '@data/sitemap-redirects';
import { toolRoute, categoryRoute, guideRoute } from '@lib/paths';

const EXTERNAL_TOOL_REDIRECTS: Record<string, string> = {
  'no-sleep-website': 'https://nosleeppage.com/',
};

const RETIRED_HREFLANG_SITEMAPS = [
  '/sitemaps/hreflang-tools.xml',
  '/sitemaps/hreflang-guides.xml',
  '/sitemaps/hreflang-categories.xml',
  '/sitemaps/hreflang-pages.xml',
];

export interface RedirectRule {
  from: string;
  to: string;
  status: 301;
}

function resolveToolTarget(toolSlug: string): string {
  if (EXTERNAL_TOOL_REDIRECTS[toolSlug]) return EXTERNAL_TOOL_REDIRECTS[toolSlug];
  const tool = tools.find(t => t.slug === toolSlug);
  if (!tool) throw new Error(`_redirects: unknown tool slug "${toolSlug}"`);
  const category = categories.find(c => c.slug === tool.categorySlug);
  if (!category) throw new Error(`_redirects: unresolved category for "${toolSlug}"`);
  return toolRoute({ slug: tool.slug, segment: category.segment });
}

function resolveCategoryTarget(categorySlug: string): string {
  const category = categories.find(c => c.slug === categorySlug);
  if (!category) throw new Error(`_redirects: unknown category "${categorySlug}"`);
  return categoryRoute(category);
}

function pushWithSlashVariants(
  rules: RedirectRule[],
  seen: Set<string>,
  dirPath: string,
  target: string,
): void {
  const withSlash = dirPath.endsWith('/') ? dirPath : `${dirPath}/`;
  const noSlash = withSlash.slice(0, -1);
  for (const from of [withSlash, noSlash]) {
    if (!from || seen.has(from) || from === target) continue;
    seen.add(from);
    rules.push({ from, to: target, status: 301 });
  }
}

function retiredOldRoute(kind: 'tool' | 'category' | 'guide', oldPath: string): string {
  const parts = oldPath.split('/');
  if (kind === 'category') return categoryRoute({ slug: oldPath });
  if (kind === 'tool') return toolRoute({ segment: parts[0]!, slug: parts.slice(1).join('/') });
  return guideRoute({ categorySlug: parts[0]!, slug: parts.slice(1).join('/') });
}

export function buildCloudflareRedirectRules(): RedirectRule[] {
  const rules: RedirectRule[] = [];
  const seen = new Set<string>();

  for (const r of toolRedirects) {
    pushWithSlashVariants(rules, seen, retiredOldRoute('tool', r.oldPath), resolveToolTarget(r.toolSlug));
  }
  for (const r of toolsPrefixRedirects) {
    pushWithSlashVariants(rules, seen, `/tools/${r.oldPath}/`, resolveToolTarget(r.toolSlug));
  }
  for (const r of categoryRedirects) {
    pushWithSlashVariants(rules, seen, retiredOldRoute('category', r.oldSlug), resolveCategoryTarget(r.categorySlug));
  }
  for (const r of categoriesPrefixRedirects) {
    pushWithSlashVariants(rules, seen, `/categories/${r.oldSlug}/`, resolveCategoryTarget(r.categorySlug));
  }
  for (const r of guideRedirects) {
    pushWithSlashVariants(rules, seen, retiredOldRoute('guide', r.oldPath), r.targetPath);
  }
  for (const r of faqRedirects) {
    pushWithSlashVariants(rules, seen, `/faq/${r.oldPath}/`, resolveToolTarget(r.toolSlug));
  }
  for (const r of sitemapRedirects) {
    if (!seen.has(r.oldPath)) {
      seen.add(r.oldPath);
      rules.push({ from: r.oldPath, to: SITEMAP_STUB_TARGET, status: 301 });
    }
  }
  for (const oldSitemap of RETIRED_HREFLANG_SITEMAPS) {
    if (!seen.has(oldSitemap)) {
      seen.add(oldSitemap);
      rules.push({ from: oldSitemap, to: SITEMAP_STUB_TARGET, status: 301 });
    }
  }

  return rules;
}

export function renderCloudflareRedirects(): string {
  const rules = buildCloudflareRedirectRules();
  const header = [
    '# Cloudflare Pages HTTP 301 redirects (generated from src/data/*-redirects.ts).',
    '# Edge Zone Redirect Rules handle /tool/productivity/no-sleep-website/ -> https://nosleeppage.com/.',
    '',
  ];
  return [...header, ...rules.map(r => `${r.from} ${r.to} ${r.status}`), ''].join('\n');
}
