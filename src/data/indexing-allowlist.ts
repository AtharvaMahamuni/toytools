// Final indexing allowlist for toytoolsapp.com (pruned 2026-12-29: 421 → 87 → 55 sitemap URLs).
// Keyed by slugs (not raw route literals) to match the repository URL-builder contract.
// Non-allowlisted tools, guides, categories, and utility pages still build and stay fully
// usable for visitors with `<meta name="robots" content="noindex, follow">`, omitted from
// sitemaps, IndexNow, and hreflang/JSON-LD clusters so crawl equity concentrates on unique
// interactive simulators, fidgets, and proven click-earning pages.

export const INDEXABLE_TOOL_SLUGS: ReadonlySet<string> = new Set([
  // Chemistry simulators (7)
  'chemical-bond-calculator',
  'crystal-field-splitting-calculator',
  'cyclohexane-chair-calculator',
  'electron-configuration-calculator',
  'molecular-geometry-calculator',
  'newman-projection-calculator',
  'reaction-rate-calculator',
  // Fidget interactive toys (8)
  'breathing-circle',
  'gears',
  'infinity-cube',
  'kinetic-sand',
  'pop-it',
  'slime',
  'spinner',
  'switch-board',
  // Physics simulators (13)
  'doppler-effect-calculator',
  'frequency-period-calculator',
  'heat-transfer-calculator',
  'ideal-gas-law-calculator',
  'inclined-plane-calculator',
  'momentum-collision-calculator',
  'nuclear-reactor-calculator',
  'ohms-law-calculator',
  'pendulum-period-calculator',
  'projectile-motion-calculator',
  'radioactive-decay-calculator',
  'simple-harmonic-motion-calculator',
  'wave-speed-calculator',
  // Proven click-earners & unique interactive standouts (12)
  'character-map',
  'coin-flipper',
  'color-contrast-checker',
  'css-gradient-generator',
  'date-format-detector',
  'equalizer-settings-generator',
  'json-formatter',
  'normal-distribution-visualizer',
  'prime-factorization-calculator',
  'sleep-hours-tracker',
  'slugify-text',
  'upi-1999-split',
]);

export const INDEXABLE_GUIDE_SLUGS: ReadonlySet<string> = new Set([
  'how-crystal-field-splitting-works',
  'how-newman-projections-work',
  'shell-quote-escalator',
  'how-an-infinity-cube-folds',
  'tic-tac-toe-two-player',
  'coin-flipper',
  'how-to-set-a-calorie-deficit',
  'how-to-track-body-weight',
  'how-to-set-an-equalizer',
  'how-a-pendulum-period-works',
  'how-frequency-and-period-relate',
  'how-ohms-law-works',
  'character-counter',
]);

export const INDEXABLE_PAGE_SLUGS: ReadonlySet<string> = new Set(['about']);

export const isIndexableToolSlug = (slug: string): boolean => INDEXABLE_TOOL_SLUGS.has(slug);
export const isIndexableGuideSlug = (slug: string): boolean => INDEXABLE_GUIDE_SLUGS.has(slug);
export const isIndexablePageSlug = (slug: string): boolean => INDEXABLE_PAGE_SLUGS.has(slug);
