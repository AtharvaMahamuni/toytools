import type { Validator, CrawledPage, QualityContext, ValidatorResult, Issue } from '../types/index.js';
import { SITE_URL } from '../config/index.js';

const BLOCKED_STRINGS = ['localhost', '127.0.0.1', 'github.io'];

export const canonicalValidator: Validator = {
  name: 'canonical',

  async detect(pages: CrawledPage[], ctx: QualityContext): Promise<ValidatorResult> {
    const issues: Issue[] = [];
    const expectedOrigin = ctx.siteUrl;

    for (const page of pages) {
      if (page.urlPath === '/404.html') continue;
      // Redirect stubs are the whole point of this exemption: a retired URL kept alive points its
      // canonical at the page that replaced it, which is what hands the link equity over. Detected
      // by the meta refresh rather than by a list of path prefixes, because that list went stale
      // the first time a tool slug was renamed (14 simulation URLs, 2026-08-04) and a validator
      // that has to be edited for every migration is a validator that blocks the migration.
      // Sources: src/data/tool-redirects.ts, src/data/faq-redirects.ts, src/data/guide-redirects.ts, src/data/sitemap-redirects.ts.
      if (page.isRedirectStub) continue;
      if (!page.canonical) continue; // missing canonical caught by build-integrity

      const c = page.canonical;

      // Deprecated cross-domain migrations carry `noindex` + an external HTTPS canonical to pass
      // search equity to the standalone destination domain (e.g., https://nosleeppage.com/).
      if (/\bnoindex\b/i.test(page.robots) && !c.startsWith(expectedOrigin)) {
        const hasBlocked = BLOCKED_STRINGS.some(blocked => c.includes(blocked));
        if (!hasBlocked && c.startsWith('https://')) continue;
      }

      // Must not contain blocked strings
      for (const blocked of BLOCKED_STRINGS) {
        if (c.includes(blocked)) {
          issues.push({
            id: `canonical:${page.urlPath}:wrong-domain`,
            severity: 'ERROR',
            category: 'canonical',
            page: page.urlPath,
            message: `Canonical contains "${blocked}" — rebuild with ASTRO_SITE set`,
            fixable: true,
            auto_fix_strategy: 'AUTO_FIX',
            detail: `Canonical: ${c}`,
          });
          break;
        }
      }

      // Must start with expected origin
      if (!c.startsWith(expectedOrigin)) {
        // Only push if not already pushed for blocked strings
        const alreadyFlagged = issues.some(
          i => i.page === page.urlPath && i.category === 'canonical' && i.id.includes('wrong-domain')
        );
        if (!alreadyFlagged) {
          issues.push({
            id: `canonical:${page.urlPath}:wrong-origin`,
            severity: 'ERROR',
            category: 'canonical',
            page: page.urlPath,
            message: `Canonical origin doesn't match expected ${expectedOrigin}`,
            fixable: true,
            auto_fix_strategy: 'AUTO_FIX',
            detail: `Canonical: ${c}`,
          });
        }
      }

      // Must match page's own URL path
      const expectedCanonical = `${expectedOrigin}${page.urlPath}`;
      if (c.startsWith(expectedOrigin) && c !== expectedCanonical) {
        issues.push({
          id: `canonical:${page.urlPath}:path-mismatch`,
          severity: 'ERROR',
          category: 'canonical',
          page: page.urlPath,
          message: `Canonical path doesn't match page URL`,
          fixable: false,
          auto_fix_strategy: 'MANUAL',
          detail: `Expected: ${expectedCanonical}, Got: ${c}`,
        });
      }

      // Must end with trailing slash (except 404.html)
      if (c.startsWith(expectedOrigin) && !c.endsWith('/')) {
        issues.push({
          id: `canonical:${page.urlPath}:missing-trailing-slash`,
          severity: 'ERROR',
          category: 'canonical',
          page: page.urlPath,
          message: 'Canonical missing trailing slash (site uses trailingSlash: always)',
          fixable: false,
          auto_fix_strategy: 'MANUAL',
          detail: `Canonical: ${c}`,
        });
      }
    }

    return { issues };
  },
};
