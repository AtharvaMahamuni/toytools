import { describe, expect, it } from 'vitest';
import { externalToolUrl } from './external-migration';

const target = {
  url: 'https://nosleeppage.com/',
  domain: 'nosleeppage.com',
  locales: ['es', 'de', 'fr', 'pt', 'ja'],
} as const;

describe('externalToolUrl', () => {
  it('resolves root URL for English and omitted locale', () => {
    expect(externalToolUrl(target)).toBe('https://nosleeppage.com/');
    expect(externalToolUrl(target, 'en')).toBe('https://nosleeppage.com/');
  });

  it('resolves localized path when target supports the locale', () => {
    expect(externalToolUrl(target, 'es')).toBe('https://nosleeppage.com/es/');
    expect(externalToolUrl(target, 'de')).toBe('https://nosleeppage.com/de/');
    expect(externalToolUrl(target, 'fr')).toBe('https://nosleeppage.com/fr/');
    expect(externalToolUrl(target, 'pt')).toBe('https://nosleeppage.com/pt/');
    expect(externalToolUrl(target, 'ja')).toBe('https://nosleeppage.com/ja/');
  });

  it('falls back to root URL when target does not host the locale or base omits trailing slash', () => {
    expect(externalToolUrl(target, 'hi')).toBe('https://nosleeppage.com/');
    expect(externalToolUrl({ url: 'https://nosleeppage.com', domain: 'nosleeppage.com' }, 'es')).toBe(
      'https://nosleeppage.com/',
    );
  });
});
