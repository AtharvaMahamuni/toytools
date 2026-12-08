import type { ExternalMigrationTarget } from '@data/types';

/**
 * Resolve the destination URL on an external migrated domain for the given locale.
 * Falls back to the root URL when the locale is `'en'` or not explicitly supported on the target.
 */
export function externalToolUrl(target: ExternalMigrationTarget, locale = 'en'): string {
  const base = target.url.endsWith('/') ? target.url : `${target.url}/`;
  if (locale && locale !== 'en' && target.locales?.includes(locale)) {
    return new URL(`${locale}/`, base).href;
  }
  return new URL('/', base).href;
}
