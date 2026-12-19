# ToyTools Changelog

All notable changes to ToyTools are documented here. The format is based on [Keep a Changelog](https://keepachangelog.com/).

## [alpha-v16.2] - 2026-12-20

### Changed

- **Migrate static deployment to Cloudflare Pages and recover crawl hygiene.**
  - Replaced 300+ HTML meta-refresh redirect stubs and retired `.xml` HTML redirect routes with edge HTTP `301` rules in `_redirects` and added security/cache headers in `public/_headers`.
  - Temporarily set `<meta name="robots" content="noindex, follow">` on non-English localized routes (`INDEXABLE_LOCALES = ['en']`), dropped `hreflang` link tags pointing to noindexed routes, and removed `hreflang-*` buckets from `sitemap-index.xml` and `sitemap.xml` while retaining English canonicals and routes.
  - Updated `.github/workflows/deploy.yml` to deploy `dist` to Cloudflare Pages via `wrangler`.

## [alpha-v16.1] - 2026-12-08

### Changed

- **Deprecate No Sleep Website on ToyTools in favor of `nosleeppage.com`.**
  - Added a prominent, mobile-friendly deprecation banner and direct CTA button to `https://nosleeppage.com/` (and localized `nosleeppage.com/{es,de,fr,pt,ja}/` destinations) across English and all 6 localized versions of `/tool/productivity/no-sleep-website/` while keeping the wake-lock utility functional below it.
  - Emitted `<meta name="robots" content="noindex, follow">` and cross-domain `<link rel="canonical">` pointing to `https://nosleeppage.com/` via `ToolConfig.deprecatedTo`, and excluded the deprecated tool URLs from tool sitemaps and IndexNow collection.

## [alpha-v16.0] - 2026-11-28

### Added

- **Multilingual support Phase 4: 6 languages (`/es/`, `/de/`, `/fr/`, `/ja/`, `/pt/`, `/hi/`) expanded from 60 to 100 flagship tools (~2,048 static HTML pages).**
  - Localized 40 additional flagship tools across Text Cleanup & Case, Finance/Family DateTime, Cron & Generators, Health & Fitness (completing 100% of `WellnessWidget` tools), Encoding/Hashing, Number Words, and JSON Schema (`camel-case-converter`, `kebab-case-converter`, `snake-case-converter`, `sentence-case-converter`, `trim-text`, `remove-blank-lines`, `normalize-whitespace`, `remove-line-breaks`, `remove-tabs`, `remove-accents`, `remove-emoji`, `paragraph-counter`, `sentence-counter`, `emergency-fund-calculator`, `rule-of-72-calculator`, `ovulation-calculator`, `pregnancy-due-date-calculator`, `cron-expression-parser`, `coin-flipper`, `dice-roller`, `random-choice-picker`, `random-name-picker`, `random-string-generator`, `heart-rate-zone-calculator`, `lean-body-mass-calculator`, `one-rep-max-calculator`, `running-pace-calculator`, `vo2-max-calculator`, `waist-to-hip-ratio-calculator`, `body-surface-area-calculator`, `binary-text-converter`, `hex-encoder-decoder`, `rot13-encoder-decoder`, `punycode-converter`, `json-escape`, `sha1-hash-generator`, `sha512-hash-generator`, `crc32-hash-generator`, `number-to-words`, `json-to-schema`; 240 `.ts` tool packs + 234 full `Guide.*.astro` pages).
  - Wired `#tt-i18n` localization across `src/lib/text/notice.ts`, `finance`, `datetime` (ovulation, pregnancy, cron), `generation` (`coinFlip`, `dice`, `choicePicker`, `namePicker`, `randomString`), all remaining `wellness` calculators, and `encoding` (`binary`, `hex`, `rot13`, `punycode`, `jsonEscape`, `numberWords`).

## [alpha-v15.0] - 2026-11-28

### Added

- **Multilingual support Phase 3: 6 languages (`/es/`, `/de/`, `/fr/`, `/ja/`, `/pt/`, `/hi/`) expanded from 30 to 60 flagship tools.**
  - Localized 30 additional high-traffic tools across Finance, Text Processing, Developer Data/Encodings, Wellness, and Date/Time (180 `.ts` tool packs + 180 full technical guides = +360 static localized HTML pages): `compound-interest-calculator`, `loan-calculator`, `sip-calculator`, `roi-calculator`, `inflation-calculator`, `savings-goal-calculator`, `cagr-calculator`, `split-bill`, `uppercase-converter`, `lowercase-converter`, `title-case-converter`, `slugify-text`, `reverse-text`, `remove-extra-spaces`, `remove-duplicate-lines`, `word-frequency-counter`, `csv-to-json-converter`, `json-to-csv-converter`, `json-to-yaml-converter`, `yaml-to-json-converter`, `md5-hash-generator`, `roman-numeral-converter`, `binary-converter`, `calorie-deficit-calculator`, `macro-calculator`, `body-fat-calculator`, `ideal-weight-calculator`, `protein-intake-calculator`, `sleep-cycle-calculator`, and `timezone-converter`.
  - Localized `FinanceWidget.astro`, `TextProcessorWidget.astro`, `word-frequency-counter/Widget.astro`, and all corresponding TypeScript calculation/validation/handoff engines (`finance`, `text/handoff`, `structured-data`, `encoding`, `wellness`, `datetime`) via `#tt-i18n` payloads with 1:1 FAQ ID parity and availability-gated bidirectional `hreflang` sitemaps.

## [alpha-v14.0] - 2026-11-27

### Added

- **Multilingual support Phase 2: 6 languages (`/es/`, `/de/`, `/fr/`, `/ja/`, `/pt/`, `/hi/`) covering the Top 30 flagship tools.**
  - Added full site chrome, search, trust pages, homepage, and 16 category hubs in Japanese (`ja`), Portuguese (`pt`), and Hindi (`hi`) alongside Spanish (`es`), German (`de`), and French (`fr`).
  - Backfilled all 10 Phase 1 tools into Japanese, Portuguese, and Hindi (30 tool packs + 30 technical guides).
  - Localized Tools 11 to 30 across all 6 languages (120 tool packs + 120 full guides): `json-minifier`, `json-validator`, `sql-formatter`, `xml-formatter`, `css-minifier`, `password-generator`, `uuid-generator`, `lorem-ipsum-generator`, `character-counter`, `reading-time-calculator`, `tdee-calculator`, `bmr-calculator`, `age-calculator`, `date-difference-calculator`, `base64-encoder-decoder`, `url-encoder-decoder`, `html-entity-encoder-decoder`, `sha256-hash-generator`, `discount-calculator`, and `px-to-rem-converter`.
  - Localized all corresponding tool widgets and client-side TypeScript engines (`repair`, `jsonValidator`, `sqlFormatter`, `xmlFormatter`, `cssMinifier`, `generation`, `wellness`, `datetime`, `encoding`, `hashing`, `pitfall`, `units`) via `#tt-i18n` payloads with 1:1 FAQ ID parity and availability-gated bidirectional `hreflang` sitemaps across 8 targets (`x-default`, `en`, `es`, `de`, `fr`, `ja`, `pt`, `hi`).

## [alpha-v13.31] - 2026-11-26

### Added

- **Multilingual support (Phase 1: Spanish `/es/`, German `/de/`, French `/fr/`) with full content parity and availability-gated SEO.**
  - Localized site navigation, footer, search, trust pages (`about`, `privacy`, `terms`, `platform`, `feedback`), homepage, all 16 category hubs, and a clean `<LanguageSwitcher />` menu.
  - Localized 10 flagship tools end-to-end across 30 tool packs and 30 full technical guides (`no-sleep-website`, `pomodoro-timer`, `word-counter`, `percentage-calculator`, `json-formatter`, `aspect-ratio-calculator`, `bmi-calculator`, `qr-code-generator`, `unix-timestamp-converter`, `text-compare`) with 1:1 FAQ parity, translated shared widgets, and client-side `#tt-i18n` engine localization.
  - Availability-gated bidirectional `hreflang` annotations (`x-default`, `en`, `es`, `de`, `fr`) in `<head>` plus XML `xhtml:link` hreflang sitemaps (`hreflang-tools.xml`, `hreflang-guides.xml`, `hreflang-categories.xml`, `hreflang-pages.xml`).
  - Added Vitest parity suite (`src/lib/i18n/i18n.test.ts`), Playwright E2E coverage (`tests/e2e/i18n.spec.ts`), and updated `check-budget.ts` and `check-crawl-hygiene.ts` to validate localized builds strictly.

## [alpha-v13.30] - 2026-11-12

### Changed

- **Formatter UI parity.** SQL Formatter, XML Formatter and Validator, and CSS Minifier and Beautifier now share the same StructuredDataWidget chrome as JSON Formatter. XML and CSS mode switches sit in the input header as an `.io-mode` select (Pretty print / Minify, Beautify / Minify), not a full-width form field above the panes. Large pastes yield so the page stays clickable.

### Fixed

- **CSS beautify performance.** Beautifying a large stylesheet no longer rescans the whole output at every brace, so a roughly 1 MB sheet finishes in a fraction of a second instead of freezing the tab.
- **XML Formatter DOCTYPE, mixed content, and errors.** A source DOCTYPE is kept. Mixed content and `xml:space="preserve"` are not re-indented. The CDATA placeholder is unique when the input already contains `tt-cdata-ph`. Well-formedness errors drop browser boilerplate and keep a line number when the parser provides one.

## [alpha-v13.29] - 2026-11-09

### Added

- **CSS Minifier and Beautifier.** `/tool/design/css-minifier/` minifies or beautifies CSS in the browser with a hand-rolled tokenizer. Comments and insignificant whitespace are removed on minify; beautify restores indentation. Strings and url() values stay intact. The guide is at `/guide/design/css-minifier/`.

### Fixed

- **CSS Minifier calc().** Spaces around `+` and `-` inside `calc()`, `min()`, `max()`, and `clamp()` (including nested calls) are kept. Negative values and `var()` stay intact. Math-function placeholders use private-use sentinels so a literal `__TTMATH0__` in user CSS is unchanged.

## [alpha-v13.28] - 2026-11-09

### Added

- **XML Formatter and Validator.** `/tool/developer-utilities/xml-formatter/` pretty-prints or minifies XML in the browser with the built-in DOMParser. Well-formedness errors report a line when the browser provides one. No schema validation and nothing leaves this tab. The guide is at `/guide/developer-utilities/xml-formatter/`.

### Fixed

- **XML Formatter entities.** Text and attribute values are re-escaped on serialize (`&`, `<`, `>` in text; `&`, `<`, `"` in attributes). CDATA stays verbatim. Round-trip tests cover entities, attributes, CDATA, and numeric references.
- **SQL Formatter comments (regression).** `--` and `/* */` comments stay in the output and do not swallow the following clauses.

## [alpha-v13.27] - 2026-11-09

### Added

- **SQL Formatter.** `/tool/developer-utilities/sql-formatter/` pretty-prints messy SQL in the browser: uppercase keywords, one major clause per line, indented parentheses. String literals, comments and identifiers stay intact. Unclosed quotes are reported. A warning fires when a quoted value looks like a password or API key. The guide is at `/guide/developer-utilities/sql-formatter/`.

## [alpha-v13.26.1] - 2026-11-09

### Changed

- **Search catalog wire.** `dist/search-index.json` leaves out a tool's display name when it equals the title-cased slug (for example Word Counter from word-counter). The palette and /search/ rebuild the name on the client, so every rendered label stays the same. The always-fetched catalog drops from 13,597 B raw to 10,079 B raw, which leaves room for three more tools without raising the wire ratchet.

## [alpha-v13.26] - 2026-11-03

### Fixed

- **Molecular Geometry bond angles.** The angle follows the molecular shape, not the electron geometry. XeF2 (AX2E3) and AX2E4 are linear at 180°, not 90°. Every AXnEm case is pinned by a test.
- **BMI rounding.** The category follows the BMI shown on screen. 150 lb at 65 in shows 25 as Overweight with 0.4 lb to lose, never "25, Healthy weight" next to a weight to lose.
- **Timezone Converter DST warnings.** A time the clocks skip (2026-03-08 02:30 in New York) says it does not exist, and a time that happens twice (2026-11-01 01:30) says which reading is used.
- **Quadratic Explorer with a = 0.** The line y = bx + c shows its single root (x = 2 for -2x + 4), and the vertex readouts say "none (a line)" instead of a vertex or two roots.
- **Unit Circle tan.** tan θ reads "undefined" at 90° and 270°, not ±99.99.
- **Inclined Plane friction.** A block at rest shows the static friction actually acting, mg sinθ (9.81 N for 2 kg at 30° with μ = 0.8), not the 13.59 N maximum.
- **Electron Configuration valence.** Main-group atoms count the outer s and p electrons. The d-block counts the outer s plus the d below it, so Pd is 10, Fe 8, Fe2+ 6 and Fe3+ 5 (they read 18, 2, 14 and 13).
- **Word Counter sentences.** Titles, initials, decimals and abbreviations such as p.m. no longer end a sentence. "Dr. Smith arrived at 3.30 p.m. today. He left." is 2 sentences.
- **Character Counter characters.** Characters are counted as people see them, so an emoji with a skin tone or an accented letter is one. "😀👍🏽 é" is 4. The platform limit bar uses the same count.
- **Discount Calculator.** A discount over 100%, or a fixed discount above the price, shows a warning that it is capped and the item is free.

### Changed

- The unused Geist font packages are removed. The brand and social image scripts render in Inter and JetBrains Mono, the site's own faces.
- Font bytes now have a budget in the build: the latin faces a page fetches (86.6 KB of 90 KB) and every font subset together (297.6 KB of 300 KB).
- Selected options in Height Comparison (cm or ft), Character Counter presets, Find and Replace toggles, Scientific Calculator modes, the Book Tracker filters, Prompt Packer formats and the fidget choices are ink pills, matching the shared chips. The ledger presets in Tip and Discount keep their bold orange text.
- A contrast test checks the cream and orange tokens in both themes: the button label on orange, text on cream, and the selected pill.

## [alpha-v13.25.1] - 2026-11-03

### Changed

- Shared pages and controls now use the warm cream canvas, ink text, and hairline cards. Orange stays on the one primary button and the focus ring.
- Primary buttons use a darker orange so the white label meets contrast. Search, guide open-tool links, feedback submit, and the 404 home link are included.
- A selected chip, setting, or segment is an ink pill. Hover stays a warm wash, so the chosen option is still obvious.
- Fonts are Inter for text and JetBrains Mono for code and results. Font files stay separate downloads so the shared stylesheet does not swallow a small subset.

## [alpha-v13.25] - 2026-11-03

### Fixed

- **Punycode prefix fix.** "Add xn-- prefix" is offered only when the label really decodes as punycode (one script, letters only). "well-known" is no longer turned into a jumble, and an xn-- label that decodes to one is reported as not valid punycode instead of Valid.
- **HTML entity semicolon fix.** The missing-semicolon fix only touches a complete known entity name followed by a non-letter, so `&copy 2026` becomes `&copy; 2026` while `&copyright` stays as typed.
- **Unix timestamp milliseconds note.** A 13-digit value read as seconds (near the year 56791) now shows a note with its date as milliseconds and says to set the unit to Milliseconds.
- **Changelog accuracy.** The alpha-v13.24 lines for the SIP step-up, the punycode prefix and the entity semicolons now say what the tools do.

### Changed

- **Repositioned Keep Screen Awake to No Sleep Website (`/tool/productivity/no-sleep-website/`).**
  - Updated primary search terminology to target "No Sleep Website" intent while maintaining natural keyword coverage for "no sleep page", "keep screen awake", "keep screen on online", and "browser wake lock".
  - Retained full backward compatibility with zero 404s:
    - Added permanent redirect stubs in `src/data/tool-redirects.ts` and `src/data/faq-redirects.ts` for `/tool/productivity/keep-screen-awake/` and `/tools/productivity/keep-screen-awake/`.
    - Redirect stubs provide instant `<meta http-equiv="refresh">`, canonical pointing to `/tool/productivity/no-sleep-website/`, `noindex` robots directive, and fallback link to hand over link equity.
    - Preserved local storage and state backward compatibility (`toytools.keep-screen-awake.duration`, legacy state fallback).
  - Enhanced user experience and visual craft:
    - Warm gold `#C89B3C` ambient halo with `@media (prefers-reduced-motion: reduce)` support.
    - Instant Wake Lock status synchronization and automatic reconnection on tab visibility/focus.
    - Updated keyboard navigation (`Space` toggle, `Escape` ambient exit).
    - Refreshed Guide and 10 FAQ items targeting genuine user search intent with zero AI-tell phrases and zero em-dashes.


### Added

- **100% Catalog Tool Craft Coverage (171 of 171 Non-Simulation Tools Declared & Verified).**
  - Completed craft affordances and static DOM wiring across the final 21 backlog tools, achieving complete 100.0% coverage across the entire tool catalog:
    - `unix-timestamp-converter`: `ts-epoch-millis` (orientation craft: a 13-digit value read as seconds, which lands near the year 56791, now gets a note with its date as milliseconds and a pointer to the Milliseconds unit. The note shipped in alpha-v13.25).
    - `rot13-encoder-decoder`: `rot13-self-inverse` (orientation craft explaining ROT13 self-inverse involution symmetry where re-running the cipher decrypts).
    - `punycode-converter`: `punycode-ace-prefix` (recovery craft offering the `xn--` ASCII Compatible Encoding prefix when a bare label decodes to a real name; corrected in alpha-v13.25 so an ordinary word such as well-known is not offered it).
    - `json-tree-viewer`: `json-tree-depth` (orientation craft providing quick visual structure orientation on deeply nested JSON hierarchies).
    - `csv-cleaner`: `csv-cleaner-delimiter` (guardrail craft catching mixed commas, semicolons, and tabs in raw CSV inputs).
    - `csv-diff`: `csv-diff-key-col` (orientation craft establishing unique identifier column keys for structured row comparison).
    - `csv-to-tsv`: `csv-tsv-raw-tabs` (guardrail craft detecting unescaped raw tab literals within CSV quoted values).
    - `csv-to-json-converter`: `csv-json-types` (orientation craft handling automatic type coercion between strings, numbers, and booleans).
    - `yaml-to-json-converter`: `yaml-tabs-disallowed` (guardrail craft detecting illegal raw tab indentation characters in YAML documents).
    - `roi-calculator`: `roi-annualized-gap` (orientation craft distinguishing cumulative ROI from annualized compound returns across multi-year investments).
    - `rule-of-72-calculator`: `rule72-high-rate-error` (guardrail craft highlighting logarithmic formula divergence when interest rates exceed 15%).
    - `savings-goal-calculator`: `savings-inflation-drag` (orientation craft illustrating purchasing power erosion on long-horizon savings goals).
    - `sip-calculator`: `sip-step-up-boost` (continuation craft declared for a future annual step-up; the calculator has no step-up input yet and models a fixed monthly amount).
    - `find-replace`: `find-replace-regex-literal` (guardrail craft distinguishing literal search from unescaped regular expression special characters).
    - `uppercase-converter`: `uppercase-turkish-i` (orientation craft addressing locale-specific dotless vs dotted 'i' casing rules).
    - `lorem-ipsum-generator`: `lorem-cicero-lead` (orientation craft explaining origin from Cicero's 45 BC De Finibus classical philosophical discourse).
    - `random-string-generator`: `random-string-entropy` (guardrail craft ensuring token character pool diversity to protect cryptographic entropy).
    - `uuid-generator`: `uuid-rfc4122-v4` (orientation craft detailing 4-bit version (0100) and 2-bit RFC 4122 variant (10xx) markers).
    - `body-weight-tracker`: `weight-moving-average` (orientation craft isolating daily hydration/sodium weight noise with smoothed trend lines).
    - `move-today-tracker`: `move-sedentary-window` (guardrail craft flagging metabolic risks of continuous sedentary bouts over 60 minutes).
    - `water-intake-tracker`: `water-climate-multiplier` (orientation craft adjusting baseline hydration recommendations for high-heat and exercise sweat rates).
  - Ratcheted `check:craft` coverage gate floor in `scripts/check-craft.ts` to `1.0` (100% catalog coverage).

### Fixed

- **Productivity & Tracker Mobile Touch Target A11y:** Ensured 44px+ touch targets on all interactive buttons across mobile viewports.
- **Strict Performance & Budget Invariants:** All pages maintained well within size budgets (<18KB gzipped CSS, <10KB gzipped search index).

## [alpha-v13.23] - 2026-11-02

### Added

- **Tool Craft Ratchet Expansion to 87.7% (150 of 171 Tools Declared & Verified).**
  - Implemented and wired declared craft affordances across 11 backlog tools spanning math, number, developer utilities, health, and datetime categories:
    - `scientific-calculator`: `calc-deg-rad-mode` (orientation craft alerting users whether trigonometric functions evaluate in degrees or radians).
    - `binary-text-converter`: `binary-text-recover` (recovery craft detecting ASCII vs UTF-8 byte boundary splits).
    - `hex-encoder-decoder`: `hex-strip-prefix` (recovery craft stripping `0x` prefixes, comma separations, or spaced nibbles).
    - `json-escape`: `json-escape-newline` (recovery craft normalizing raw carriage returns and escaped backslashes).
    - `combinations-permutations-calculator`: `comb-n-ge-r` (guardrail craft indicating $n < r$ impossibility before calculation errors occur).
    - `prime-factorization-calculator`: `prime-composite-trivial` (orientation craft identifying composite test numbers and powers of 2).
    - `fraction-calculator`: `fraction-mixed-improper` (recovery craft converting mixed fractions into improper fractions).
    - `macro-calculator`: `macro-percentage-sum` (guardrail craft ensuring macro protein/carb/fat split percentages sum to exactly 100%).
    - `body-fat-calculator`: `body-fat-waist-spread` (orientation craft identifying boundary cases where Navy body fat tape measurements diverge).
    - `timezone-converter`: `tz-dst-ambiguity` (orientation craft flagging fall-back 1-hour daylight saving time ambiguity).
    - `age-calculator`: `age-leap-year-boundary` (orientation craft identifying leap year birthday boundaries).
  - Raised the `check:craft` coverage gate floor in `scripts/check-craft.ts` from 81.2% to 87.7% (150/171 tools).

- **Catalog-wide SEO & Generative Engine Optimization (GEO).**
  - Evaluated content intelligence across the tool catalog with `seo-engine/scripts/analyze-tool.ts`: all newly crafted tools passed all quality criteria (Overall $\ge 75$, Writing Quality $\ge 70$, Usefulness $\ge 60$, Query Targeting 100%, 0 AI-tell phrases, 0 em-dashes).
  - Reinforced authoritative quotable definitions ("What is..."), comparison formats ("X vs Y"), and troubleshooting solutions for LLMs (Google AI Overviews, Perplexity, ChatGPT).
  - Verified full agentic crawler and discovery suite: `robots.txt`, `llms.txt`, `llms-full.txt`, `ai.txt`, `ai.json`, `robots-ai.txt`, `brand.txt`, `faq-ai.txt`, and `identity.json`.

### Fixed

- **Budget & Performance Guarantees:** Maintained all 420 built pages strictly under budget caps, including 11.5KB gzipped CSS (ceiling 18.0KB) and 9.8KB gzipped search terms (ceiling 10.0KB).

## [alpha-v13.22] - 2026-11-02

### Added

- **Accessible Keyboard & URL State Sharing for Simulators.**
  - **Keyboard Navigation:** Added keyboard interaction controls to interactive physics simulation canvases (`<canvas tabindex="0" role="region" aria-roledescription="interactive physics simulation">`). Users can pause/play with `Space`, reset parameters with `R`, cycle speeds with `[` and `]`, and adjust primary parameters with `ArrowLeft`/`ArrowRight`. Added visible focus indicator on focused canvas.
  - **URL State Encoding & One-Click Sharing:** Wired non-default simulation parameters to URL hash encoding (`#p=...`). Added dedicated "Share" button to copy shareable deep-links to simulation experiments with instant visual clipboard feedback.
- **Tool Craft Ratchet Expansion (>81% Catalog Coverage).**
  - Declared and wired thoughtful craft affordances for 11 backlog tools across finance, productivity, generation, datetime, and developer utilities:
    - `compound-interest-calculator`: `compound-regular-contribution` (highlights dominant impact of periodic deposits over time).
    - `emergency-fund-calculator`: `emergency-months-target` (anchors target to essential outgoings rather than gross income).
    - `cagr-calculator`: `cagr-volatility-gap` (clarifies smoothed CAGR assumptions vs drawdown reality).
    - `inflation-calculator`: `inflation-purchasing-power` (translates percentage drop into doubling time and purchasing haircut).
    - `pomodoro-timer`: `pomodoro-distraction-free` (clean distraction removal without account walls).
    - `todo-list`: `todo-wake-lock` (keep-awake toggle prevents phone screen sleep while working).
    - `notepad`: `notepad-local-persist` (instant local auto-save with offline backup JSON).
    - `qr-code-generator`: `qr-error-correction` (guidance on module density vs physical damage resilience).
    - `date-difference-calculator`: `date-diff-inclusive-bounds` (resolves inclusive vs duration edge-cases).
    - `cron-expression-parser`: `cron-dow-dom-or` (warns about standard cron OR semantics between DOM and DOW).
    - `html-entity-encoder-decoder`: `html-entity-recover` (one-tap unwrap of double-escaped entities, and a missing semicolon after a complete entity name; corrected in alpha-v13.25 so ordinary words such as `&copyright` are left alone).
  - Raised the `check:craft` coverage gate floor from 74.8% to 81.2% (139 of 171 tools declared and DOM-verified).

### Fixed

- **Content De-duplication Gate Clean (0 Near-Duplicate Pairs).** Rewrote overlapping privacy explanations, algorithmic definitions, and match mechanics across 24 tools (including hash generators, text counters, game tools, fidgets, data converters, and UPI calculators) to eliminate boilerplate while passing `check:duplication`.
- **Query Targeting & SEO Alignment.** Refined discriminating token slots in tool configs (`tic-tac-toe`, `normalize-whitespace`) ensuring 100% targeting compliance against search intent corpus.
- **Budget Compliance.** Preserved strict `<18KB` gzip CSS limits across productivity tools and `<10KB` interaction search terms footprint.

## [alpha-v13.21] - 2026-11-01

### Changed

- **Modern Design & Brand Mark Retheme.** Replaced legacy palettes with the Cursor-inspired design language per `DESIGN.md`: Cursor Orange (`#f54e00`), warm cream canvas (`#f7f7f4`), near-black warm ink (`#141412` / `#26251e`), and refined hairline borders (`#e6e5e0`). Rethemed the ToyTools site mark (`siteIconSvg()`) to a near-black warm-ink ground with radiant Cursor Orange monogram and subtle tool engine rails, maintaining >5.2:1 non-text WCAG contrast and safe perceptual distance (>33) from all 16 category accents across `favicon.svg`, raster PNGs, touch icons, and social banner cards.
- **Desktop Full-Screen & Play-Mode Sizing Fix.**
  - **Fidget & Canvas Tools:** Resolved unbounded desktop scaling in Play Mode where the infinite cube, kinetic sand, slime, spinner, gears, pop-it, switch-board, and breathing-circle stretched across large monitors (1080p, 1440p, 4K) into unwieldy, distorted proportions.
  - **Tactile Desktop Dimensions:** Capped desktop play stages (`[data-feel-board]`) at `max-width: min(92vw, 36rem)` and `max-height: min(80vh, 560px)` with centered margin auto, while preserving edge-to-edge responsiveness on mobile viewports. Individual tools now retain natural, comfortable tactile dimensions (`--infinity-max: min(85vw, 68vh, 26rem)` for 3D cube, 4:3 sand tray ratio, 1:1 slime and spinner proportions).
- **Simulator Canvas Physics & Direct Manipulation Overhaul.**
  - **Direct Manipulation Affordances:** Added interactive tactile affordance halos, grip ridges, angle arcs, and drag guides across simulators so draggable objects (pendulum bob, cannon aiming, spring mass, gas piston, wave crest, ramp angle) are instantly recognizable and responsive.
  - **Physics Fidelity:** Fixed SHM spring direct manipulation to suspend numerical integration while holding the mass block and release cleanly from rest with $v = 0$ at $t = 0$. In projectile motion, added live elastic aiming vector with speed badge and trajectory preview. In pendulum, added pivot angle arc $\theta$ in degrees and glowing capture ring. In ideal gas law, added a tactile piston handle with horizontal drag arrows and grip ridges. In inclined plane, added interactive ramp angle arc, top adjustment knob, and complete free-body force vectors ($F_{\parallel}$, $f$, $N$).
  - **Workstation Simulation Canvas UI:** Elevated stage canvas with active grab states (`cursor: grab` / `cursor: grabbing`), refined playback controls with speed selector pills, custom orange range sliders, live measurement stat cards, and dynamic theme switching across 2D/graph canvases.
- **Removed Landing Page Carousel Auto-Scroll & Pause/Play.** Replaced the distracting auto-advancing timer and play/pause button on the homepage "New tools" carousel with clean manual previous/next navigation and fluid horizontal touch-swipe.
- **Complete Design Revamp Across Tools, Guides, FAQs & Articles.**
  - **Tool Pages:** Enhanced tool navigation bar, result panels, category discovery pills, guide teaser cards, and knowledge drawers with hairline elevation.
  - **Guides & Articles:** Refined editorial typography with negative tracking on headings, active table-of-contents indicator in Cursor Orange, elevated code and callout blocks, and polished related content cards.
  - **FAQs:** Upgraded question accordions with animated rotating chevrons, Cursor Orange interactive hover states, and comfortable reading measure.
  - **Search & Navigation:** Upgraded search inputs, pill triggers, category chips, and directory link grids.

## [alpha-v13.20] - 2026-11-01

### Fixed

- **Height chart fits six marks.** Narrower columns fit all six bars in the chart on a phone and on a desktop, with no hidden sideways scroll. Long names wrap instead of being cut off. The chart is a named region you can reach with Tab, and a list read by screen readers gives every name and height. Axe passes with six marks.
- **Height chart styles load only on its page.** The chart's styles were bundled into every number tool page (about 525 B gzip). They now ship only with Height Comparison.
- **Named choices on simulators.** Isotope (Radioactive Decay), Mode and View (Fraction Bars) are labelled selects, so a screen reader hears "Fluorine-18", "Add" or "Circles", not 0, 2 or 1. View replaces the 0 or 1 Circles slider.
- **Fraction circles no longer overlap.** Each row of circles has its own band, sized to leave room for its label, and the group is centred.
- **Drag hints sit under the canvas.** On Fraction Bars and Radioactive Decay the drag hint no longer covers the equation line or a caption.
- **Box messages stay in view on a phone.** A number box message sits right under its box and scrolls into view when it appears.
- **One privacy line on the trust badge.** The badge on private tools now says what you enter stays on your device, the same line as the tooltip and the schema. Offline, local and lookup tools keep their own badges.

## [alpha-v13.19] - 2026-11-01

### Fixed

- **Fraction Bars inputs match the drawing.** Each numerator now stops at twice its denominator, the most one fraction can draw. Typing 24 with a denominator of 1 writes 2 back into the slider and the number box, and a note says each fraction holds at most 2 wholes. Before, the inputs said 24 while the page drew and stated 2/1.
- **Height Comparison stores nothing.** The page is private, but it wrote every typed name and height to this browser and never read them back. It now writes nothing, removes a record an older build left, and a reload starts from You and the door. The FAQ says so.
- **Accurate privacy wording on every page.** The old no-upload sentence overclaimed, because the site loads analytics and has a feedback form. Meta descriptions, FAQ answers, JSON-LD, the trust chip and the footer now use the line the AI files use: what you enter stays on your device. A build check fails if the old sentence reappears anywhere in the built site, including this changelog, so older entries now paraphrase it.
- **Radioactive Decay controls.** Elapsed time and the half-life card show the isotope's unit (minutes, days or years). The elapsed slider spans ten half-lives of the chosen isotope, with a step near a hundredth of a half-life, and re-clamps when the isotope changes.
- **Number boxes show the value used.** On every simulator, a number box follows every change, from a slider, a preset, a mode switch or a re-clamp, so typing 8/4 and then dragging the denominator to 1 shows 2 in the box while 2/1 is drawn. An empty, garbled, out-of-range or (on a whole-number input) decimal entry shows a message under the box that names the value in use, for example "Use a whole number from 200 to 600 K. Using 600 K.", and is marked invalid. The value in use is written back on Enter or when the box loses focus; a blank box goes back to the value it held. The chair's Temperature box no longer shows 1000 while the result uses 600 K, and a Fraction Bars box no longer keeps 1.5 while 2/2 is drawn.
- **What Is My IP privacy line.** The page asks an IP echo, so its JSON-LD, its guide and the footer tooltip no longer say what you enter stays on your device. They use the lookup statement instead, and the build check fails if a network-lookup tool's page or guide makes a device claim.

## [alpha-v13.18] - 2026-10-31

### Added

- **Infinity Cube.** `/tool/fidget/infinity-cube/` folds one hinge at a time. A second swipe during a fold is ignored, and five folds return to one cube. Reduced motion jumps to the end pose. The guide is at `/guide/fidget/how-an-infinity-cube-folds/`.
- **Cyclohexane Chair.** `/tool/chemistry/cyclohexane-chair-calculator/` flips a chair and keeps up as up while axial and equatorial trade places. A methyl group prefers the equatorial chair by 7.6 kJ/mol, about 95.5 percent of the population at 298 K (K = 0.047). The chair is drawn in 3D with axial and equatorial bonds, and the flip swaps every pair. The guide is at `/guide/chemistry/how-cyclohexane-chairs-work/`.
- **Fraction Bars.** `/tool/math/fraction-bars-calculator/` drags equal parts of one shared whole, as bars or circles. 2/4 and 1/2 shade the same length, and 1/2 + 1/3 is drawn as 5/6. A sum draws as many wholes as it needs, so 3/2 + 3/2 shades three and reads 3. The fraction calculator links here. The guide is at `/guide/applied-math/how-fraction-bars-work/`.
- **Radioactive Decay.** `/tool/physics/radioactive-decay-calculator/` watches 400 nuclei of fluorine-18, iodine-131, cobalt-60, or carbon-14. The curve is the expected count, and this run can miss it: at one half-life the expectation is 200. The screen clock is a compressed scale, not the real half-life (carbon-14 is 5730 years). Type an elapsed time in the isotope's unit to read the expected count left. The guide is at `/guide/physics/how-radioactive-decay-works/`.

### Fixed

- **Infinity Cube.** Face colours stay on the blocks after the fold script repaints them, and a face pressed against a neighbour is not drawn, so the closed shape reads as eight blocks. The half on the open hinge keeps those faces, and its edge is gold, so that half is the one to tap.

## [alpha-v13.17] - 2026-10-29

### Added

- **Height Comparison.** `/tool/number/height-comparison/` draws several heights on one scale, in centimetres or feet and inches. The chart opens with You at 170 cm beside a common 80 inch interior door, and you can add a basketball rim (10 ft), a kitchen counter (36 inches), or the US adult averages from the 2015 to 2018 NCHS survey (men 175.3 cm, women 161.3 cm). Typing 5.11 in feet mode is decimal feet, about 5 ft 1.3 in, and the page offers one tap to use 5 ft 11 in instead. The lineup stays in this browser. Copy writes both units and the gap as text. The guide is at `/guide/number-utilities/height-comparison/`.

## [alpha-v13.16.3] - 2026-10-28

### Added

- **llm.txt, llms.html and robots-ai.txt.** Three more generated AI files. /llm.txt is a short llms.txt: the summary and links to llms.txt, llms-full.txt and the identity files. /llms.html is llms.txt rendered as HTML, with noindex, a canonical to the home page, and no sitemap entry. /robots-ai.txt (ADF-010) allows the same AI crawlers robots.txt names, from the same list, gives the same sitemap and no Crawl-delay, and adds Discovery: lines for llms.txt, llms.html, ai.txt, ai.json, identity.json, brand.txt and faq-ai.txt. llms.txt and ai.json list all three.

### Fixed

- **Privacy wording in the AI files.** llms.txt and llms-full.txt still said the no-upload sentence in the Fidgets and Games category blurbs and in each tool's Privacy line. The category blurbs now end "What you enter stays on your device." (short enough for their meta descriptions), and each Privacy line says "The text, files and values you enter in tools are processed on your device and not uploaded.", the same shared fact the site-wide privacy line opens with (the site uses analytics, and the feedback form sends what you submit, see /privacy/). The Fidgets and Games category pages use the new blurb too. A test fails the build if any generated AI file says the no-upload sentence.

## [alpha-v13.16.2] - 2026-10-28

### Added

- **Identity files for AI systems.** Five new files sit next to llms.txt: /brand.txt (how to write the ToyTools name, the domain and accounts), /ai.txt (crawling, training and citation are allowed and attribution is appreciated, the same policy as robots.txt), /faq-ai.txt (common questions as plain question and answer pairs, including the Contact and feedback page's FAQ), /ai.json (the same identity and policy as JSON) and /identity.json (the Organization and Person JSON-LD every page carries). All five are generated from the same facts as llms.txt and the page JSON-LD, and llms.txt lists them.

### Fixed

- **Site-wide privacy wording.** llms.txt, llms-full.txt and the identity files said the no-upload sentence about the whole site. They now say what is true of the site: the text, files and values you enter in tools are processed on your device and not uploaded, the site uses analytics, and the feedback form sends what you submit. The FAQ answer and ai.json link /privacy/. Per-tool privacy lines are unchanged.

## [alpha-v13.16.1] - 2026-10-28

### Added

- **Terms of use page.** A new /terms/ page sets out the standard terms: ToyTools is free, runs on your device, and is provided as is with no warranty. Calculators give estimates, not professional advice. The page is in the sitemap and in llms.txt.

### Changed

- **The footer links Contact and feedback, and Terms.** The footer's feedback link now reads "Contact and feedback" on every page (it still carries the tool on a tool page, and no email address is shown), and a Terms link sits next to Privacy. The /feedback/ page is titled "Contact and feedback" too, in its title, heading, page schema and breadcrumb, and its URL is unchanged. llms.txt names the same page. The build now fails if any page in the sitemap has a footer without About, Privacy, Terms and the contact link.

## [alpha-v13.16] - 2026-10-27

### Changed

- **Related tools stay in the category unless hand-picked, with at least two per tool.** The related row on a tool page, the Related Tools list on a guide, the sibling links at the end of a guide and the knowledge graph link same-category tools that share the engine, the pattern and engine, or the family, or are hand-linked in either direction. Sharing only the category or a word is not enough, and nothing leaves the category automatically. Tools that had fewer than two good siblings now carry hand-picked links instead: the health calculators link the body weight, move and water trackers, the text counters link the matching cleanup tools, the tip and tax calculators link Split Bill, margin and markup link the ROI calculator, and the board games link the dice roller. The Roman numeral converter offers Binary Converter, Number to Words and Scientific Calculator, and none of the numeral tools reaches the tax or tip calculators.

## [alpha-v13.15] - 2026-10-27

### Changed

- **Whitespace guide hub (pilot).** The Normalize Whitespace guide is folded into the whitespace hub, now titled "Remove Blank Lines and Normalize Whitespace", with a cleanup chooser table, a normalize whitespace section with before and after examples, and the order of operations. The old guide URL redirects to the hub, and the Normalize Whitespace tool page links to the hub. The Trim Text and Remove Extra Spaces guides link to it too. Normalize Whitespace gains a worked address example in its FAQ. No other guides were merged.

### Fixed

- **Old URLs never 404.** A new build check confirms that all 22 old URLs Search Console reports as not found (renamed developer guides, the old plural tool and category paths, and the retired case converter guide) still build redirect pages. It also fails the build if a sitemap lists favicon.ico, an FAQ URL, a redirect page, a noindex page, or a page that does not exist, or if the whitespace hub guide drops out of the sitemap.

## [alpha-v13.14] - 2026-10-27

### Added

- **Word Frequency: Ignore numbers.** A new option, off by default, leaves numbers such as 2026, 1,000, 3.14 and 10:30 out of the table while words like 1st and mp3 stay. A shared link can turn it on with `?numbers=ignore` (and `?common=hide` or `?sort=alpha` for the other options); the page reads these but never writes them to the address bar or stores them.
- **Quantum Tic Tac Toe: deselect.** Tapping the first square of a move again deselects it, and screen readers hear "Row 2, column 2 deselected. Pick two different squares."

### Changed

- **Names use "and", not "&".** Every existing name with "&" was renamed. The categories are now Money and Finance, Date and Time, Health and Fitness, Design and CSS, and Music and Audio. Tool names, page titles, section headings and Guide links now say "and", for example URL Encoder and Decoder. Every URL and slug is unchanged. New names must spell out "and" too: the scaffold refuses a name with "&", and the build fails on "&" in any name, title or SEO title, or on a name written with "&" anywhere in the site source. The planned PDF category is now "PDF and Files". Search still matches "&" queries, so "Date & Time" finds Date and Time.

### Fixed

- **Decimal commas.** Typing "1,5" into any calculator now means 1.5, not 15. Complete thousands grouping such as 1,500, 12,345,678 or 1,50,000 still reads as a whole number, and an unclear mix such as "1,2,3" or "1.500,25" is refused instead of guessed.
- **Tiny results.** A value that is not zero no longer displays as 0: a BMI of 0.0025 used to read "0, Underweight" and now reads 0.0025. Very small values use scientific notation (2.5e-7). Money still rounds to cents.
- **"0,500" is 0.5.** A leading zero group is not thousands grouping, so "0,500" and "0,5" read as 0.5, and "0,500,000" is refused as ambiguous.
- **One number parser for finance.** UPI MDR, UPI 1999 split, Split Bill, Shop UPI Tally and the shared finance number check all read typed amounts through the shared parser.
- **UPI 1999 split field.** A paise amount such as 2.4 stays as typed next to the "whole rupees only" error instead of showing a rounded 2.
- **Apostrophes.** Word counts treat every apostrophe form (don't, don’t and the left-quote and fullwidth variants) as the same word.

## [alpha-v13.13.2] - 2026-10-26

### Fixed

- **Calculators on phones.** The space held for a result is now held only while the page's script fills it in, and it is released at your first tap or keystroke or a few seconds after the page loads. With scripts turned off, or when a result is empty or short, pages such as Type Scale and Color Shades no longer show a large blank area. Results still appear without pushing the page down.
- **Data saver.** Grouped tools no longer prefetch a sibling page when your browser asks to save data or the connection is 2G.

## [alpha-v13.13.1] - 2026-10-25

### Fixed

- **Calculators on phones.** The result area now holds its space from the first paint, so the inputs and the Copy and Reset buttons no longer jump down when the answer appears. This covers the finance, health, math and network calculators, plus Px to Dp, Px to Rem, Color Shades and Type Scale. The space held is never taller than the result that fills it, so the settled page looks the same as before.
- **Faster loading on grouped tools.** Tools with mode pills, such as the health and finance calculators, no longer download every sibling page while they load. That was up to 16 pages, about 360 KB, on a health calculator. A sibling page is now fetched when you hover, focus or touch its pill, so switching still feels instant.

## [alpha-v13.13] - 2026-10-25

### Changed

- **Five physics simulations.** Pendulum Period, Frequency and Period, Wave Speed, Heat Transfer and Nuclear Reactor now say what people search for in their page descriptions: simple pendulum, hertz to seconds, the wave equation, conduction and Newton's law of cooling, reactor kinetics, what happens past prompt critical, and the reactor period.

### Fixed

- **Category chips.** The active chip is centred again whenever the row or a chip changes size, so a late font or layout change can no longer leave Prep for a model partly out of view on a 320px phone, including right after you tap it. A hand scroll on the row is still never undone.
- **Research roadmap.** Simulation guides are counted with the other guides. Newman Projection Calculator and the other simulation tools no longer show up as missing a guide.

## [alpha-v13.12.2] - 2026-10-24

### Fixed

- **Home and Search.** On a narrow phone, the active category chip from a shared `?cat=` link is no longer clipped at the edge of the chip row. The row centred the chip before the web font loaded, and the font made the chip wider. The row now centres it again once fonts are ready. Only the chip row scrolls sideways, and the page stays where it opened.
- **Home and Search.** If you scroll the chip row yourself before the font has loaded, the row stays where you left it instead of jumping back to the active chip.

## [alpha-v13.12.1] - 2026-10-24

### Fixed

- **Home and Search.** Opening a shared `?cat=` link no longer jumps the page down to the chip row. Only the chip row scrolls sideways to bring the active chip into view, and the page stays where it opened.

## [alpha-v13.12] - 2026-10-24

### Added

- **Home and Search.** A row of category chips filters the "Browse all tools" directory on Home and the results on `/search/`, with each chip showing its tool count. Tapping a chip shows only that category, and tapping it again or tapping All clears it. On Search the chip combines with the text box, and an empty result names the category and offers a button to show all categories. The choice lives in the address bar as `?cat=`, so a filtered view can be shared and Back undoes it; an unknown category shows everything. Nothing is saved on the device. Without JavaScript each chip is a link to its category page.

### Fixed

- **Search.** Back and Forward restore the search text along with the category, and the results are rerun. Before, going Back to an earlier search showed its address but an empty box and every tool.
- **Search.** The category filter works before the search index has loaded and offline, and a category is matched by its id rather than its display name. Search announces each result once, not twice. Unselected chips have a stronger border in both themes, and the active chip scrolls into view in the chip row.

## [alpha-v13.11] - 2026-10-23

### Changed

- **Board games.** Tic Tac Toe, Connect 4, Chess Tac Toe, and Quantum Tic Tac Toe draw every piece as a large SVG shape in theme colours, so X, O, the Connect 4 discs, and the chess pawn, rook, knight, and bishop read clearly in light and dark themes. Connect 4 O is a thick ring so the two colours differ by shape as well. The chess hand buttons show the piece icon.
- **Board games.** A picked piece, a selected square, or the first square of a pair is outlined, and every legal square shows a dot, or a ring on an occupied square. The last move is outlined until the next move, undo, or rematch. A chip beside the status shows whose turn it is. Escape drops a selection, and tapping a picked chess piece or a selected chess square again drops it. Chess Tac Toe has no king, so there is no check to show.
- **Chess Tac Toe.** X pieces are solid and O pieces are outlined in the accent colour, so the two sides differ by shape, not only colour. The turn chip shows the current player's piece in that same style.
- **Chess Tac Toe.** Selecting a piece on the board says which piece and how many legal moves it has, for example "Rook selected, 3 legal moves". The note clears when the piece is dropped.

### Fixed

- **Board games.** The chess hand and choice buttons were missing their styles, because the buttons are drawn by script and the scoped rules never reached them.

## [alpha-v13.10] - 2026-10-21

### Added

- **Ovulation Calculator.** `/tool/health/ovulation-calculator/` finds a fertile window, an ovulation date, and the next period from the last period, the cycle length, and the luteal phase. A luteal phase other than 14 days moves the ovulation date and the fertile window together, and the page says by how many days. The next period stays on the cycle length. A 14 day phase keeps that note hidden. Dates stay on the device.

### Fixed

- **Ovulation Calculator.** A last period more than one cycle before the day you are counting now rolls forward to the cycle that day falls in, and the page says how many cycles it projected and asks for the latest period. A last period more than a year back is refused. A cleared cycle or luteal field names that field. Clearing only the last-period date still asks for the first day of the last period.
- **Ovulation Calculator.** The result, the FAQ, the guide, and the llms "Does not" line say this is a calendar estimate, not contraception, and that timing varies. A line under the result says the same. The guide adds ovulation tests versus the calendar, an irregular cycle and PCOS note, and a Sources section, and its headings no longer repeat the FAQ. The meta description now says it is not birth control.
- **Pregnancy Due Date Calculator.** A last period more than 44 weeks before the day you are counting is refused. A line under the result says it is an estimate from dates only and to talk to a midwife or doctor. The FAQ and guide add an irregular cycle and PCOS note, the guide adds last period versus ultrasound dating and a Sources section naming Naegele's rule, ACOG Committee Opinion 700, and the NHS, and its headings no longer repeat the FAQ.
- **Loan Calculator.** A term under a year is accepted as a fraction, down to one month. The guide says it is arithmetic, not financial advice, and that the last payment can differ by a few cents from rounding. A privacy FAQ is added and the meta description is rewritten.
- **Image Palette Extractor.** The title is shorter, an error is announced as an alert, and the palette sits in a polite live region. The contrast checker and shades generator guides link to it.
- **Date and finance calculators.** Each calculator now loads on its own page only, so date and finance tool pages carry about 8 KB less JavaScript. The budget check now counts those lazy chunks.

## [alpha-v13.9] - 2026-10-21

### Added

- **Pregnancy Due Date Calculator.** `/tool/health/pregnancy-due-date-calculator/` projects a due date, weeks pregnant, and trimester dates from the first day of the last period. A cycle other than 28 days moves the due date, the days remaining, and the estimated conception date. The week count and the trimester dates stay on the last period, and the page says by how many days. A 28 day cycle keeps that note hidden. Dates stay on the device.

### Fixed

- **Pregnancy Due Date Calculator.** The trimester card shows the dates the second and third trimesters start. Estimated conception says it is the cycle length minus 14 days. A cleared cycle field asks for the cycle length. The guide's month shortcut uses 31 March 2026, where 280 days and the shortcut land on different days.

## [alpha-v13.8] - 2026-10-21

### Added

- **Image Palette Extractor.** `/tool/design/image-palette-extractor/` reads a picture on this device and returns a short dominant-color row. Each stop shows its share of the samples, so a large background is one wall and the subject color keeps a seat. A display-p3 sample that falls outside sRGB is copied as the clamped hex, and the page says so. Copy CSS writes custom properties. What you enter stays on your device. On a phone the colors sit above the file and the preview.

### Fixed

- **Image Palette Extractor.** An ordinary sRGB color, such as pure blue, no longer raises the out-of-gamut line. That line stays for a display-p3 sample that actually falls outside sRGB. A color that sits only on the last column of the picture is included in the sample.
- **Search.** A category word such as finance or health finds the tools in that category again. The category name is added when ranking, from the name already stored on the catalog, so the search-terms file stays the same size.

## [alpha-v13.7] - 2026-10-21

### Added

- **Loan Calculator.** `/tool/finance/loan-calculator/` works out the monthly payment and the interest on a fixed-rate loan. Enter a price, an optional down payment, a yearly rate, and a term in years. An extra monthly payment comes off the principal and shortens the payoff. A yearly rate under 3% or over 36% says the field is a percent per year. Home loans of 15, 20, and 30 years are scenarios on the same page.

### Fixed

- **Loan Calculator.** A payment under one cent still runs to the end of the term, and the headline says it is under $0.01. The page does not call that an extra payment, and it does not call a rounded-away interest charge a zero rate. The monthly payment, the interest, the total, and the timeline now come from one cent schedule. An extra under half a cent is ignored. A rate whose rounded payment does not reduce the principal is rejected. The yearly-rate note waits until a typed 1 or 2 settles, so the first digit of 12 or 24 does not flash the warning.

## [alpha-v13.6] - 2026-10-21

### Changed

- **Body Surface Area.** The sentence under the cards gives the same signed spread as the card, for example "Mosteller minus Du Bois is +0.005 m²."
- **Health error messages.** Every health calculator error starts with a capital letter, for example "Your weight must be greater than zero."
- **VO2 Max.** A distance between 6 and 100 km (or the same in miles) says it is more than a world-record pace for twelve minutes. A metre count typed as kilometres still says so, and a very short distance says it is too short to read. Age and Resting pulse show 30 and 60 as examples instead of 0.
- **Sleep Hours Tracker.** The input is named "Hours slept today". Logging 0 or a negative number shows "Enter hours above 0." instead of doing nothing. The other typed-value trackers say "Enter a value above 0."
- **Simulation screen-reader summary.** The live summary waits until typing or dragging settles, then speaks once. The points list help line is no longer a live region, so it is not read again after an error clears.

### Fixed

- **Number boxes.** "1e9" reads as a billion instead of 1. Text that is not a number, such as "abc" or a half-typed "1e", now gives "... must be a number." instead of keeping the last result. This applies to every health, finance, math, date and network tool that uses the shared number box.
- **Linear Regression points list.** "0x10" and "1e1" are refused. Only plain decimals are read.

## [alpha-v13.5] - 2026-10-21

### Added

- **Linear Regression Playground points list.** A text list under the controls holds one x, y per line and stays in sync with the canvas. Type a line to add a point, edit a line to move it, delete a line to remove it. The fit, the measurements and the canvas follow as you type. A line that is not two numbers from 0 to 10 is named in the help text, and the last good fit stays.

### Changed

- **Simulation sliders.** A slider with no unit is named by its label alone, for example "Mean", not "Mean in units".
- **Linear Regression observations.** A fit of three or more points with nothing else to report says its R² and how to refit, instead of the "Press Play" placeholder. This simulation has nothing to play.
- **Quantum Tic Tac Toe.** With one open square left, that square's label ends in ", last square".

### Fixed

- **Chess Tac Toe.** Picking a hand piece or one of your own pieces clears the note left by a refused move.

## [alpha-v13.4] - 2026-10-21

### Changed

- **Game boards and the keyboard.** Tic Tac Toe, Connect 4, Chess Tac Toe and Quantum Tic Tac Toe boards are one Tab stop. Arrow keys move between squares, Home and End go to the ends of the row, and Enter or Space plays the focused square.
- **Chess Tac Toe for screen readers.** A square names its owner and piece, for example "Row 1, column 1, X rook". Hand buttons are named "Place pawn", "Place rook" and so on, and still show the letter.
- **Game trust badge.** The four games show the Offline badge. The old "Data stored only on this device" badge was wrong, because the games save nothing.

### Fixed

- **Quantum Tic Tac Toe.** While a collapse is waiting, the first tap on a square says "Choose how the cycle collapses with the buttons under the board." It no longer half-selects a pair with no hint.
- **Colorblind Simulator.** "rgb (1,2,3)" with a space before the parenthesis reads as one color. The cap note and the error are linked to the input only while they are shown.

## [alpha-v13.2.1] - 2026-10-21

### Fixed

- **Colorblind Simulator.** rgb(), rgba(), hsl() and hsla() colors work in the list. The list split on every comma and space, so rgb(255, 0, 0) broke into pieces and was refused. A color written as name(...) now stays whole, and hex and CSS names still split on spaces or commas.
- **Colorblind Simulator cap.** A list longer than eight colors says "Only the first 8 colors are shown." instead of dropping the rest silently.
- **CSV Column Picker.** A header name wins over a position. Keeping 2024 from an id,2024 header keeps the 2024 column, and keeping 1 from a b,1 header keeps the column named 1. A number is read as a position only when no header has that name, and the notice says which reading was used. Names and positions can be mixed in one list.
- **CSV Column Picker notices.** Rows with fewer fields than the header are counted in a notice, and a name that differs only in letter case gets a "Did you mean" hint.

## [alpha-v13.2] - 2026-10-20

### Fixed

- **Chess Tac Toe and Quantum Tic Tac Toe.** A refused tap keeps the selected piece, or the first square of a two-square move. The note still names the rule, and the board stays put.
- **Chess Tac Toe selection.** Only your own piece can be picked to move. Tapping an empty square or the other player's piece names the rule and selects nothing, so the next tap starts fresh instead of repeating "That is not your piece." Tapping another of your pieces moves the selection to it.

### Changed

- **Connect 4 guide.** Every horizontal four and every diagonal four uses the center column. A vertical four does not.
- **Chess Tac Toe guide.** Pieces slide only after all four are placed, and a captured piece must be placed again before that player slides. A boxed set that slides after three pieces is a different ruleset.
- **SEO extract.** A Wikipedia page whose root class contains the word menu is kept. The old selector deleted the whole document, so those pages scored as empty.

## [alpha-v13.1] - 2026-10-20

### Added

- **Connect 4** (`/tool/game/connect-4/`). Two players drop discs on one phone. The column under the pointer lights up, and the disc drops when the finger lifts. Four in a row wins. Undo takes one disc back, and the score moves with it. The page does not match two players over the network.
- **Chess Tac Toe** (`/tool/game/chess-tac-toe/`). Each player has a pawn, a rook, a knight, and a bishop on a 4 by 4 board. A refused tap names the rule, and the board stays put. Four of your own pieces in a line wins. The page does not decide the game by checkmate.
- **Quantum Tic Tac Toe** (`/tool/game/quantum-tic-tac-toe/`). A move marks two squares, and the board draws the link. When those marks close a cycle, the other player chooses the collapse. A spooky three in a row does not win. The page does not teach the mathematics of quantum mechanics.
- **All four boards** keep the score only in the open page (nothing is saved), have a Reset score button, announce the turn, the result and a refused move to screen readers, name each square by row and column (and the winning line), and hand the first move of a rematch to the other player.
- **Connect 4 from the keyboard.** Enter or Space on a focused square drops one disc into that column. A tap or click still drops exactly one.
- **Quantum Tic Tac Toe** says on the page, in the guide and in the FAQ that it is a simplified variant without Goff's half-point scoring. Two marks on the same pair of squares now collapse either way instead of being refused, and the game is no longer called a draw while the last square is open. With one square left the banner says "X: tap the last square to finish.", and a single tap places the classical mark there, which can still win.
- **Chess Tac Toe** says on the page and in the guide that there is no draw rule, so a stuck board ends with Rematch.
- **Selections are announced.** The square picked to move in Chess Tac Toe and the first square of a Quantum pair read ", selected" to screen readers, and the hand piece you picked in Chess Tac Toe is a pressed button.
- **Hot Seat.** Tic Tac Toe, Connect 4, Chess Tac Toe, and Quantum Tic Tac Toe switch from one row on each of those pages.

### Changed

- **Tic Tac Toe** sits in that Hot Seat row. Coin flip and dice roller stay linked from the page.

## [alpha-v13.0] - 2026-10-20

### Added

- **Games** (`/category/games/`). A category for two-player boards on one device. No account, no matchmaking, and no computer opponent.
- **Tic Tac Toe** (`/tool/game/tic-tac-toe/`). X and O share one phone. A second tap on a filled square does not place another mark. X is a cross and O is a ring, each with its letter. Undo takes back one move, including a win, and the score moves with it. Rematch clears the board, keeps the score, and gives the first move to the other player. Reset score sets the tally back to zero. Nothing is saved: the score lives only in the open page. The turn, the result and a refused tap are announced to screen readers, a second tap on a taken square is announced again, and each square is named by its row and column, with the winning line called out. The page does not play against a computer.

## [beta-v12.14] - 2026-10-19

### Changed

- **Tool pages link home.** The tool's icon in the title bar is now a link to the ToyTools home page, labelled "ToyTools home" for screen readers, with a small ToyTools mark at its bottom-right corner. It fades slightly on hover and more when pressed, and shows the usual focus ring from the keyboard, drawn wide enough to take in the mark. The bar is no wider, the icon keeps its full size next to long names on phones, and tool names are still never cut short. Widgets shown on their own, tool pages framed inside another site, and tools installed as an app keep the plain icon, with no link and no badge.

## [beta-v12.13] - 2026-10-17

### Added

- **Perceptual Gradient Generator** (`/tool/design/css-gradient-generator/`). Two stops blend in OKLCH. Copy CSS writes `linear-gradient(to right in oklch, ...)`. The strip is painted from sampled hex. The note names a gray sRGB middle, as with blue to yellow, and stays hidden when the chroma drop is small, as with two grays.
- **Waist to Hip Ratio Calculator** (`/tool/health/waist-to-hip-ratio-calculator/`). Waist divided by hip, with the WHO 2008 cuts: 0.90 for men and 0.85 for women. An 80 cm waist over 100 cm is 0.80. The note appears when one side looks like the other unit, such as 32 beside 102 reading 0.31 until the waist is taken as inches. The page does not compute waist to height ratio.
- **Body Surface Area Calculator** (`/tool/health/body-surface-area-calculator/`). Mosteller is the hero and Du Bois stays beside it, with the signed spread. At 175 cm and 70 kg the two nearly agree. At 160 cm and 90 kg the note names a gap of about 0.07 square metres. A height in metres is refused. The page does not compute a chemotherapy dose.
- **VO2 Max Calculator** (`/tool/health/vo2-max-calculator/`). A 2.4 km twelve-minute run reads 42.4 ml/kg/min by the Cooper test. Age and a resting pulse use Uth with a Tanaka max heart rate, shown as a second number when both methods exist. Age 30 and a resting pulse of 60 read 47.7 beside that run, and the note names the gap. A distance typed in metres into the kilometre field is rejected. The page does not compute fitness age.
- **Sleep Hours Tracker** (`/tool/health/sleep-hours-tracker/`). Log hours slept. The streak counts a logged day, and the summary is the change from the first night in the window to the latest, not a labeled weekly average. Above 9 hours the note says the log still counts time awake in bed. A value above 16 hours is refused. The log stays on this device.

### Fixed

- **VO2 Max and Running Pace.** Switching km and mi keeps a distance to 2 decimals, so 2.45 km becomes 1.52 mi instead of 1.5 mi and the VO2 max no longer moves by 0.8 on a unit switch. Body weights and lengths still keep 1 decimal.
- **Perceptual Gradient Generator.** Each stop chip picks a black or white label from its OKLCH lightness, so the #0000ff chip is readable. The note now says the colors between the stops fall outside sRGB, not the stops. At exactly 180 degrees apart the strip turns the same way as the copied CSS. A color with transparency, such as #0000ff80, is blended as opaque and the note says so.
- **Waist to Hip Ratio Calculator.** The band compares the ratio itself, as WHO does, so 0.897 is Below 0.90. A ratio that would round across the cut shows three decimals.
- **Trackers (water, move, body weight, sleep).** Importing a backup checks every entry. A value that is not a number, is negative, or is above the tracker's limit, such as 99 hours of sleep, is skipped, and the toast says how many were skipped. No chart shows NaN.

## [beta-v12.12] - 2026-10-17

### Changed

- **Date Format Detector reads the whole column.** When a line only works day first, such as 25/03/2025, and no line only works month first, the hero says Day first and cites that line: "Day first: line 4 (25/03/2025) only works that way." The ambiguous rows are then read day first, each naming the line that decided it, and a Resolved by the column count appears. Month first works the same. When one line only works day first and another only works month first, the hero says Mixed, cites one line for each, and the rows stay ambiguous. ISO and named-month dates never decide the order, and with no deciding line the output is unchanged. Nothing is saved.
- **Date Format Detector.** 1999/04/2025 and 0031/04/2025 are told apart by the leading zero: a padded first part is a day or month, and a first part with no leading zero is a second year.

## [beta-v12.11] - 2026-10-16

### Added

- **Date Format Detector** (`/tool/datetime/date-format-detector/`). Paste a column, one date per line. A row where both numbers are 12 or under shows both civil dates, such as 03/04/2026 as 3 April 2026 or 4 March 2026. When both orders fall on the same day, such as 08/08/2026, the row is not counted as two different days. A number above 12, a named month, and a year-first ISO date have one reading when that day exists. A day that is not on the calendar is unreadable, and it is not also counted as a missing zone or a two-digit year. A timestamp with no zone is flagged, because the civil day can move once a zone is applied. Two-digit years use a stated pivot: 00 to 69 are 2000 to 2069, and 70 to 99 are 1970 to 1999. The note names how many rows can be read as two different days, and stays hidden when every row has one reading. The paste is capped at 200 lines, and a trailing blank line does not count as an extra line. The check runs on the device. The page does not pick a locale or rewrite the paste.
- **Date Format Detector, review fixes.** When no row can be read, the note says how many could not be read and names the lines, such as "Lines 1 and 2 could not be read.", instead of "can be read two ways: 0 of 1". Each unreadable row says why: a day not on the calendar, a time out of range, mixed separators such as 03/04-2025, a zone with no time, a compact date such as 20250403, an ordinal such as 3rd, or year 0. Year-first dates read without zero padding, so 2025/4/3 and 2025-4-3 are 3 April 2025. A paste over 200 lines now says in the note where it stopped.

### Changed

- The Date & Time category now says the catalog can show when a date can be read two ways.

## [beta-v12.10] - 2026-10-14

### Fixed

- **Finance calculators (SIP, compound interest, CAGR, ROI, inflation, savings goal, emergency fund).** Switching currency rescales only the starting defaults and preset or scenario amounts, so they keep reading natively. An amount you typed keeps its value and is only regrouped for the new currency, because there is no live exchange rate.
- **Split Bill, UPI MDR Estimator and UPI 1999 Split** work in rupees only, so the currency menu that changed nothing is gone.
- **Split Bill, UPI MDR Estimator, UPI 1999 Split and UUID Inspector** no longer save what you type in this browser or write it into the page address. Values saved by older builds are removed the next time a page opens, and settings such as the UPI kind are kept. Each page shows the standard privacy line, and the privacy page no longer says these calculators keep inputs in the address.
- **Negative rates.** A rate or any amount below 0 now gets a clear error, such as "An interest rate cannot be negative. Enter 0 or more.", instead of quietly becoming 0 when you leave the box. The plus and minus steps still stop at the field's limits.
- **Health calculators (BMI, BMR, TDEE, calorie deficit, body fat, ideal weight, protein).** The metric and imperial switch converts what is in the boxes: 70 kg becomes 154.3 lb and 175 cm becomes 68.9 in. A remembered imperial setting no longer opens BMI with 175 inches and an error. The BMI FAQ says so.
- **Linear Regression Playground.** Max residual also shows the placeholder on a vertical line.
- **JSON tools.** If part of a tool fails to load, the page says so instead of keeping its last output.
- **JWT Decoder.** A token whose expiry comes no later than its not-before time, with both still ahead, reads Never valid.
- **Big integers in the converters.** The internal marker is a fresh random token, so data cannot imitate it.
- **CSV to TSV.** Files with hundreds of thousands of rows no longer fail while counting columns.

### Fixed before release (review round)

- **One-Rep Max and Running Pace.** The unit switch converts the right way: 100 kg becomes 220.5 lb and back to 100 kg, and 5 km becomes 3.1 mi. A One-Rep Max kg or lb choice no longer leaks into the body calculators' metric or imperial setting.
- **Health calculators.** Load Example and Reset keep the unit switch in step, so switching to imperial after an example converts again. Toggling units and straight back restores the exact value you had (181 cm stays 181) unless you changed it in between.
- **Field limits.** Now that a typed value is no longer silently clamped, every limit is checked by the calculator itself: SIP, CAGR and Savings Goal years stop at 100, Emergency Fund months at 24, and a negative bodyweight or hip on Body Fat gets an error. A test walks every field of every calculator so a limit cannot be missed again.
- **Finance currency.** A value changed with the arrow keys or the minus and plus buttons counts as typed, so a currency switch keeps it. Split Bill and the UPI tools no longer store a currency at all.

## [beta-v12.9] - 2026-10-14

### Fixed

- **CSV tools.** A quote in the middle of a field, such as 5" or =HYPERLINK("x"), stays part of the text. A quote that opens a field and is never closed now gets a clear error naming the line, instead of swallowing the rest of the file into one cell. CSV Column Picker reads quotes the same way.
- **Scientific Calculator.** In degree mode cos(90), sin(180) and similar angles give exactly 0, and tan(90) is undefined, instead of tiny rounding leftovers or a huge number. Radian mode is unchanged.
- **Slugify Text.** ß, Ø, Ł, æ and Œ are spelled out as ss, o, l, ae and oe instead of being deleted, so "Straße" becomes "strasse". A line in Cyrillic, Chinese or another non-Latin script that slugifies to nothing gets a note saying why. The FAQ matches.
- **Reverse Text.** Reverses by whole character as people see it, so an accent typed as a separate mark stays on its letter, and flags, skin tones and joined emoji stay whole.
- **Invisible Character Detector.** The zero-width joiner inside an emoji like 👩‍💻 or a family emoji is kept in the cleaned text and not reported. The FAQ says so.
- **Linear Regression Playground.** When every point has the same x, Slope, Intercept and R² show the placeholder the other simulations use for an undefined value, and the "Two points always give R² = 1" note no longer appears.
- **JSON to CSV, JSON to YAML, CSV to JSON and YAML to JSON.** Integers too large for a JavaScript number, such as 9007199254740993 and 12345678901234567890, come out exactly as written instead of rounded.
- **HTML Entity Encoder and Decoder.** Decodes every HTML5 named reference, such as &eacute;, &euro; and &frac34;, using the browser's own list, so the page carries no extra table.
- **CSV to JSON.** Repeated column names keep every column: the second "x" becomes "x_2".
- **JWT Decoder.** A token whose expiry has passed shows as Expired in the summary even when its not-before time is in the future, matching the claims table.
- **JSON Diff.** No longer saves what you paste. Panes saved by older builds are removed the next time the page opens, and its privacy line now matches: "Runs entirely on your device" plus a no-upload sentence

## [beta-v12.8] - 2026-10-14

### Added

- **Normal Distribution Visualizer** (`/tool/math/normal-distribution-visualizer/`). Drag the mean, the standard deviation, and a bound on the bell curve. The page shows z, the left-tail area, and the right-tail area, and those two areas add to 1. Sigma stops at 0.2 so the curve cannot collapse into a spike. The 68, 95, and 99.7 bands update as you move the bound.
- **Linear Regression Playground** (`/tool/math/linear-regression-playground/`). Place and drag points and read the least-squares line, its equation, and R squared. The five default points give y = 0.91x + 1.11 and R² of 0.880. Two points always report R² of 1. One far point is named when it dominates the slope.
- **Lean Body Mass Calculator** (`/tool/health/lean-body-mass-calculator/`). Boer, James, and Hume from height, weight, and sex, shown together. Boer is the labeled default. A man of 80 kg and 180 cm stays quiet, because the formulas sit within 5 kg. A heavier body that splits Boer and Hume by 5 kg or more gets the gap named. The figure is not a medication dose.
- **CSV Column Picker** (`/tool/developer-utilities/csv-column-picker/`). Keep named columns and drop the rest. A semicolon file that a comma split would smash into one column is reread, and the page says so. A pick by column number says an inserted column will move the field. A named comma file stays quiet. What you enter stays on your device.

### Changed

- Pomodoro Timer and Pop It guides now cover the stuck points people actually describe: a five-minute break that opens a feed, and a missing physical pop-it board. Hex Encoder and JSON to CSV gained the same Reddit intent research. Their guides were already answering those jobs.
- `/architecture/` lists categories, engines, and the shared layers, and opens each one in the side panel. The Mermaid diagram is gone, so the page no longer downloads that library. An engine still lists the tools it powers and the other engines it connects to.
- Removed the analysis notes for work that has already shipped. Five notes stay in `docs/analysis/`: engine scalability, Chrome extensions, tool craft, SEO ranking gaps, and gap remediation.

### Fixed before release (review round)

- **CSV Column Picker.** A file saved with a byte order mark (as Excel does) can be picked by its first column name. A header with a space after the comma, like "id, name", matches the typed name. A column whose name contains a comma can be picked by putting it in double quotes. A file over 10 MB gets a clear error instead of blocking the page. A tab file's notice now says it has more tabs than commas.
- **Lean Body Mass Calculator.** A height under 50 cm, or under 20 in, is refused with a "Not metres?" or "Not feet?" hint instead of a nonsense result. In imperial the formula spread reads in pounds. The FAQ and guide explain why James drops at a very high weight.
- **Linear Regression Playground.** When every point has the same x, the page says the line is vertical (x = c) instead of showing y = 0.00x plus the mean.

## [beta-v12.7] - 2026-10-13

### Fixed

- **Hidden boxes stay hidden.** An element marked hidden never shows, site-wide. This removes the empty QR box on 10 generator pages, the strength bar on 8 generators that are not the password generator, an empty details row on two generators, and an empty result panel on 6 date and time tools.
- **JSON Formatter and JSON Minifier.** Clearing the input while a large result is still on its way no longer brings back the old output or a stale "Valid". JSON nested more than 2,000 levels deep, or larger than 20 MB, gets a clear error instead of freezing the page. The duplicate-key warning names each key once and lists at most 5, then says how many more.
- **QR Code Generator.** Text too long for one QR code now gets a clear message with its size in bytes and the limit for the chosen error correction, instead of "Generation failed". Since beta-v12.4.3, accented Latin text such as café is sent as UTF-8, so a very old scanner that expects Latin-1 may show it wrongly.
- **Word Counter and Character Counter.** Download Report works for text that is only spaces. Only an empty box has nothing to download.
- **Word counts.** don't and don’t, with a straight or curly apostrophe, count as one word in Unique Words, Top Words and the Word Frequency table. Trimming punctuation never splits an emoji or other character outside the basic range, even in malformed text.

### Changed

- **Percentage Calculator.** Percentage change shows a plus sign on increases (+350%), and the line under the result says Increase, Decrease or No change. Screen readers announce the new result.
- **Tip Calculator.** A tip over 100% or a split over 1,000 people still calculates, with a short note to check the number.

### Docs

- The JSON Formatter guide no longer says it re-serializes your JSON. The Reading Time guide says empty text shows 0 min. The Age Calculator FAQ says "old", not "older". The Line Counter FAQ says "Hello" followed by a line break is 2 lines, as the tool counts it. The JSON Minifier FAQ about big numbers now answers the minifier's own question.
- The privacy page says Clear saved input on one JSON tool also clears the tools that share its text.

## [beta-v12.6] - 2026-10-13

### Fixed

- **Word Frequency and Word Counter split on dashes again.** En dashes, em dashes and the
  horizontal bar now separate words, so "dog", "tired" and "slept" joined by em dashes count as three words in Words, Unique Words,
  Top Words and the Word Frequency table. A hyphen in "well-known" still keeps it one word, and a
  spaced dash on its own no longer counts as a word.
- **Commas between letters split words.** "red,green" is two words, while 1,000, 1,000,000 and
  3.14 stay one word each. Unique Words still never exceeds Words.
- **Tip calculator.** A negative custom tip percentage shows its message once, next to the field,
  instead of twice.
- **Word Counter goal row.** The empty progress row stays hidden until you set a goal.
- **Same Words count on the other text counters.** The Character, Letter, Line, Paragraph,
  Reading Time, Sentence and Space counters show a Words figure from the same code, so it changes
  the same way. Figures built on it (average word length, average sentence length, reading and
  speaking time) follow it.
- **Web addresses stay one word.** A word starting with http://, https:// or www. is no longer
  split at commas or dashes, so https://ex.com/?a=1,b=2 counts as one word.
- **Web addresses next to other words.** A web address still ends at an en/em dash, at a comma
  right after the site name ("https://ex.com,next" is two words) and at a comma that starts another
  address. A web address in quotes or brackets is recognised, and HTTPS:// or WWW. in capitals works
  too.
- **Clearer word rules in help.** The Word Counter and Word Frequency FAQs say words split on
  spaces, line breaks, en/em dashes and commas outside numbers.
- **Word Frequency help.** The FAQ and guide no longer say every language works. Chinese,
  Japanese, Korean and Thai do not put spaces between words, so a run of that text counts as one
  word.

## [beta-v12.5] - 2026-10-07

### Added

- **Colorblind Simulator** (`/tool/design/colorblind-simulator/`). A palette under protanopia, deuteranopia, tritanopia, the three anomaly types, and achromatopsia, all on one screen. The simulation is Machado, Oliveira, and Fernandes (2009) in linear sRGB. When two colors that started apart land together, the note names the cone type and both hex values. Pure red and pure green stay apart, because they differ in lightness. Blue cone monochromacy is not simulated. What you enter stays on your device.
- **IPv4 Converter** (`/tool/developer-utilities/ipv4-converter/`). One address as dotted decimal, a 32-bit integer, eight-digit hex, and binary. 192.168.0.1 is 3232235521 and 0xC0A80001. An octet above 255 is rejected. An IPv6 paste is not cut down. An IPv4-mapped address offers the embedded IPv4 host. The integer 8888 offers 8.8.8.8, and 19216811 is left ambiguous.

## [beta-v12.4.4] - 2026-10-06

### Fixed

- **Tip calculator split.** Split Between now starts at 1, so a fresh bill shows the tip and total
  straight away. A split of 0, a negative number or a fraction (2.5) gets an inline message, and
  the per-person rows are cleared instead of showing $0.00 or the last valid split's figures. The
  rows show only for a valid split of 2 or more (a style rule had kept them visible whenever the
  script hid them). Clear resets the split to 1. A negative custom tip percentage now gets an
  inline message too, instead of being treated as 0% without a word. Nothing typed is stored or
  written to the address bar, as before.
- **Unique Words never exceeds Words.** The Word Counter's Unique Words and Top Words, and the Word
  Frequency Counter's table, now split words the same way as the headline Words count: on spaces
  and line breaks, with punctuation at either end trimmed and case folded. "well-known", "e-mail",
  "don't", "1,000" and "3.14" are one word each, so `don't stop well-known e-mail` is 4 words and 4
  unique words (it was 6 unique), and Top Words no longer lists "well", "known", "e" or "mail".
- **JSON minifier keeps your data exactly.** Like the formatter in beta-v12.4.3, it no longer
  parses and re-serializes: it removes the whitespace between the original tokens, so integers
  above 2^53, 1.0, 1e5, string escapes and key order stay exactly as written. Duplicate keys are
  kept and named in a warning. "The data is unchanged" on the page is now true.

## [beta-v12.4.3] - 2026-10-06

### Fixed

- **JSON formatter keeps your data exactly.** It used to parse and re-serialize, so integers above
  2^53 were rounded (12345678901234567890 became 12345678901234567000), 1.0 became 1, 1e5 became
  100000 and string escapes were rewritten. It now re-indents the original tokens, so numbers,
  escapes and key order stay exactly as written; only whitespace changes. Duplicate keys are kept
  as written and named in a warning, because most JSON parsers keep only the last value. The JSON
  minifier and validator have their own code paths and are unchanged by this release.
- **Whitespace-only text counts.** Three spaces are 3 characters. The empty state now shows only
  for truly empty input. The fix is in the shared text counter, so the character, space, letter,
  line, word, sentence, paragraph, word frequency and reading time counters all count
  whitespace-only text (no words, sentences or paragraphs; lines and spaces as typed).
- **Month-end ages and durations never show negative days.** The age calculator and the date
  difference calculator share one years-months-days breakdown that counts whole months from the
  start date and clamps to the last day of a shorter month: 31 January to 1 March is 1 month and
  1 day, and 31 March to 1 May is 1 month and 1 day. Total days, weeks and weekdays are unchanged.
- **A 29 February birthday falls on 28 February in non-leap years, for the age too.** Born
  2000-02-29, on 2027-02-28 the age reads 27 years, 0 months, 0 days, matching the "Happy
  birthday!" banner and the FAQ.
- **Percentage change from a negative value has the right sign.** The change divides by the size of
  the starting value, so -20 to 50 is a 350% increase, not -350%.
- **QR codes with emoji and non-Latin text scan back exactly.** Text is encoded as UTF-8, so
  `Héllo 😀` and `日本語 测试` decode as typed. Tests decode the generated code with a real QR reader.

## [beta-v12.4.2] - 2026-10-06

### Fixed

- **Private tools stop saving what you type.** Every tool page whose notice says "Nothing stored
  unless you choose to save it" (134 tools, flagged with `data-ephemeral` on the page) now keeps
  typed input on the page only. `ToyTools.state` writes and returns only the option fields a tool
  names (a converter's direction, a calculator's units, generator options without their free-text
  fields), so a reload starts with an empty form. Reported on Base64, URL, SHA-256, age, date
  difference, title case, color format and QR; fixed in the shared runtime, so it covers the 111
  private tools that saved typed input through it, plus JSON tree viewer and color shades, which
  saved on their own (4 more, the password, UUID, lorem and coin generators, only ever saved
  options and are unchanged). A tool with no setting to keep writes no record at all. Of the 134,
  the 14 work-in-progress tools below keep typed input again and now say so in their notice; the
  other 120 private tools keep the "Nothing stored unless you choose to save it" promise.
- **Private tools stop writing typed values into the address bar.** 23 of them (age, date
  difference, timezone, Unix timestamp, cron, systemd timer, sleep cycle, the finance growth
  calculators, CIDR, fraction, matrix, prime factorization, statistics, triangle, combinations and
  the equalizer preset name) synced inputs to the URL as you typed, so a reload refilled them. On a
  private page that sync is now off. Copy link still builds a link with your values, and opening
  such a link still fills the form. After you change a value on a page opened from such a link,
  the address goes back to the plain page (no values written), so a reload no longer restores the
  link's old values over your edits. The bill-splitting and UPI calculators, which keep their data
  in this browser, still keep their inputs in the address as you type; the privacy page's Links
  you share section now says so instead of claiming no calculator does.
- **QR Wi-Fi password is never stored.** Neither are the SSID, the Text or URL value, or vCard
  details. The password field is masked, with a Show toggle.
- **Recent conversions live in the open tab only.** The list is kept in memory for the page view
  and is gone on reload. Nothing is written to session or local storage.
- **One-time cleanup for returning visitors.** The first page load after this release removes what
  older builds saved from private tools: input envelopes, shared group input, the raw Base64, color
  shades and expected-digest keys, the health body profile and session Recent conversions. Mixed
  envelopes are reduced to their options, so settings survive. Option-only keys and data tools
  (notepad, todo, trackers, pomodoro, ledgers) are never touched.

- **Work-in-progress tools keep what you type, on this device.** People come back to JSON and
  CSV they are working on, so 14 private tools keep typed input in this browser as they did before
  this release: JSON Formatter, JSON Validator, JSON Minifier, JSON Tree Viewer, JSON to CSV, JSON
  to YAML, YAML to JSON, CSV to JSON, CSV Diff, JSON Schema Validator (new: it never saved before),
  JSON to JSON Schema, Find and Replace, Text Compare and Regex Tester (pattern, test text and
  replacement). One
  catalog flag, `keepInput`, drives it. Their notice says "Your input stays on this device (never
  uploaded)", a Clear saved input button wipes the saved input and the fields, and the one-time
  cleanup leaves their keys, so returning visitors keep their saved JSON. Clear wipes input only:
  settings such as the regex flags and find and replace toggles stay. It also removes a grouped
  tool's own key, and reloads the page without a view transition, so no error reaches the
  console. A grouped tool's older own key (JSON Formatter, Minifier, Tree View, JSON to CSV, CSV to
  JSON, JSON to YAML, YAML to JSON, CSV Diff) is merged into the group key the page reads: moved
  there when the group key holds no input, removed otherwise, so each tool has one live key. Recent conversions stay
  in the open tab and the address bar is never written. Tools that can hold a secret (JWT, the
  encoders including JSON Escape, hashes, passwords, QR), personal or health data, and quick
  converters, calculators and counters still keep nothing.

### Changed

- **Health calculators no longer keep a reading history or a shared body profile.** Both were
  stored typed input. The "change since your last check" line and the prefill between BMI, TDEE,
  body fat and macro calculators are gone; the unit choice is still remembered.
- **Grouped tools carry text through the switcher in tab memory.** A plain click on a group pill
  hands your text to the sibling page via `window.name`, which that page reads and wipes; a reload
  or a new tab starts empty. JSON Tree View takes part again, with Format and Minify. The JSON
  tools, JSON and CSV, and JSON and YAML groups are work-in-progress tools, so there the text is
  also kept on this device.
- **Regex tester remembers only real flag letters** from its flags box (d g i m s u v y, each
  once), never other text typed there. A box of only invalid letters keeps the default g.
- **Copy says what is saved.** FAQs and guides for the health calculators, color shades, shell
  quote, text repeater, name and choice pickers, scientific calculator and QR, plus the privacy
  page, now match the behaviour.
- **Inline runtime notes moved to the component frontmatter** so they stop shipping in every
  page's HTML. Net of this release's additions, the heaviest tool page (JSON tree viewer) is
  about 0.6 KB gzipped lighter. The cleanup chunk is fetched once per browser and has its own
  3 KB ceiling in the budget check.

## [beta-v12.4.1] - 2026-10-05

### Changed

- **Related tools rotate within each tier.** Same-category siblings come first inside a tier, and
  the list starts just after the current tool in registry order, wrapping round. Tier membership
  and tier order are unchanged. Pages that used to hog every sibling's related row (for example
  camel-case-converter at 61 inbound) share those slots; late-registry tools and previously
  peer-orphan guides gain inbound links. Measured on 365 indexable pages: peer orphans among the
  audit's 13 guides go from 3 to 0; tools with no other tool page linking them go from 28 to 4.
- **You May Also Need shows each target once.** usedWith, nextSteps and alternatives share one
  seen set, in that order, so a tool named in an earlier block is not repeated later. A block that
  loses a repeat still fills from the rest of its authored list. 121 of 172 guides used to list
  the same tool two or three times.

### Fixed

- **Scaffold dates use the India-time day.** New tools and guides get today's date in Asia/Kolkata
  (the day rolls at 05:30 IST), not the UTC day.
- **Redirect stub titles say "has moved".** The seven stub templates no longer put an em dash
  between the tool name and "moved".

## [beta-v12.4] - 2026-10-05

### Fixed

- **Color Shades Generator checks the color you typed.** The contrast note names your hex and the stop that holds it (#3b82f6 at stop 500 is 3.68:1 on white), that stop keeps your exact hex, and swatch text is picked by WCAG contrast instead of lightness, so every label reaches 4.5:1.
- **Matrix Calculator agrees with itself on singular matrices.** For a matrix of whole numbers (up to 8 by 8, each within ±2^53), Determinant and Inverse are computed exactly with BigInt (Bareiss) elimination, so the determinant is exact and both call the matrix singular exactly when it is 0. [[1e8, 1e8+1], [1e8-1, 1e8]] and Pascal 8 have determinant 1, Vandermonde 1..8 has 125411328000, and their inverses are exact. Other matrices use one floating-point test that judges each pivot against its own row, so [[0.1, 0.2], [0.3, 0.6]] is singular in both, while diag(1e-9), diag(1, 1e-15) and diag(1e160, 1) stay invertible and keep their determinants (1e-18, 1e-15 and 1e160), and Hilbert 6 and 7 invert. There, an inverse keeps a small real entry next to a large one in rows that span up to about 1e13, and a 2 by 2 step that rounding calls singular says ≈ 0 instead of a false = 0. Tidying no longer rounds real values such as 12345.0001, 1e-13 or 1e297.
- **Triangle Solver rounds each angle on its own.** An isosceles 1, 3, 3 triangle shows 80.406° twice instead of 80.41° and 80.4°. Values show significant figures, so a 0.003 side is not printed as 0, "Right triangle" needs a real 90°, and a thin 179.97° triangle solves. The three rounded angles can add to anything from 179.994 to 180.006, and the result says so. This replaces the beta-v12.3 sum fix.
- **The New badge lasts five days, as documented.** It lasted six. The six beta-v12.3 tools lose it on 7 October at 05:30 IST.
- **The New tools row can be paused.** A 48px Pause button stops it and reads Play while it is paused, and Play starts it again, on phones too. Any touch, wheel, key or scroll on the row pauses it the same way, and a mouse over the row holds it only while the mouse stays there. Reduced motion still never starts it.
- **Type Scale samples are no longer scroll traps.** A 1.3 line box holds the descender of g, and a base under 1px is rejected, as the message always said.
- **File Hash Verifier no longer judges a new file against an old checksum.** The expected digest is not saved between visits any more, and a Clear button empties the page. Its description now says what the tool does: an ISO by SHA-256, or a file up to 32 MB by MD5.
- **Sleep Cycle Calculator arithmetic in the FAQ and guide.** Skipping the minutes to fall asleep makes the alarm ring about 15 minutes before the last cycle ends, not after it. With zero minutes, bedtimes move later and wake times earlier.
- **Guides carry their real publish date.** The Article datePublished is the day each guide first shipped in IST, taken from git history, not its last update, and no guide claims a day before the first commit. Where that day was later than a guide's update date, the update date moved up to match (27 guides). A guide's sitemap lastmod follows the guide's own date, so rewriting a guide no longer moves its tool's date.
- **Remove Extra Spaces examples use ordinary spaces.** The tool collapses spaces and tabs, not the non-breaking spaces the examples used.

### Changed

- **Shorter titles and fuller descriptions for the new tools.** Matrix, Type Scale, File Hash and Color Shades titles fit 60 characters, the matrix and file hash guide titles are shorter, and the six new tools and Pomodoro Timer end their descriptions with "Runs entirely on your device" plus a no-upload sentence
- **Applied Math is titled Math Calculators and Simulations.** The Applied Math, Design and Date and Time descriptions now name the triangle, matrix, shade scale, type scale and sleep tools.
- **The six new guides lost their keyword lists.** Each keeps one worked example, the sleep guide hedges its one sleep-stage claim, and a competitor name is gone. The type scale guide no longer calls the golden ratio a musical interval.
- **More guides link where readers go next.** 22 guides now link back to a tool whose guide links them, 8 guides that no other page linked get a link, and the scientific calculator guide points to the triangle solver.
- **Search understands more phrasings** for the six new tools, such as "what time should i go to bed", "inverse matrix" and "sha256sum".
- **New tools are marked with `addedOn` only.** The unused `isNew` flag is gone from every tool, the add-tool skill and the scaffold, and the registry check rejects a missing, impossible or future `addedOn`.
- **The New row tests run on a pinned clock.** The end-to-end tests for the New badge and the row build and browse at a fixed date, so they no longer break after 7 October.

## [beta-v12.3.1] - 2026-10-05

### Changed

- **Fifteen guides answer the question people search for.** Remove Tabs covers Excel, Word and code. Remove Extra Spaces covers Word, Google Docs, Excel TRIM and text pasted from a PDF. Remove Line Breaks covers LF and CR, Excel, Word and regex. Trim Text covers Excel TRIM and trim() in code. Remove Accents covers code and the letters NFD cannot split. Sentence Case covers Word, Google Docs and code. SHA-256 shows how to check a checksum on Windows, macOS and Linux and why the same text can hash differently. Base64 walks "Man" to TWFu, explains the 33% overhead, and compares Base64URL. HTML Entities lists the five characters and how escaping changes by context. JWT decodes a real header and reads exp and iat as Unix seconds. Tip covers tipping by service and abroad. Reading Time gives a words-to-minutes list and why calculators differ. Percentages works one set of numbers through every formula. Inflation shows ₹1,00,000 after 10 years at 3, 5 and 7%, the real return, and the rule of 72. The notepad guide is now about temporary notes: what survives a restart or cleared data, and how to back up.
- **Six tool pages have clearer titles and descriptions.** Trim Text, Remove Blank Lines, SHA-1, URL Encoder, Tip Calculator, and Pomodoro Timer. Pomodoro Timer no longer repeats the brand in its title, and its first search concept is now "pomodoro timer".
- **Twenty guides link to the page that answers the next question.** 26 links in total, built with a new `guidePathBySlug` helper, so a link to a tool without a guide fails the build instead of shipping a dead link.
- **The number shelf on the home page shows Tip Calculator in place of Scientific Calculator.**

### Fixed

- **The Remove Blank Lines guide no longer says lines of spaces need Trim Text first.** The tool already removes them.
- **The Sentence Case guide no longer says the rest of each word keeps its case.** The converter lowercases everything first.
- **Titles that ran past 60 characters, repeated the brand, or used an em dash are shortened.**

## [beta-v12.3] - 2026-10-02

### Added

- **Triangle Solver** (`/tool/math/triangle-solver/`). Enter any three parts and see the other sides and angles, including both SSA answers, drawn to scale.
- **Sleep Cycle Calculator** (`/tool/datetime/sleep-cycle-calculator/`). Bedtimes and wake times in 90 minute cycles, counting the minutes it takes to fall asleep.
- **Color Shades Generator** (`/tool/design/color-shades-generator/`). A 50 to 950 tint and shade scale from one color, in OKLCH, copied as CSS, with a note when a step fails contrast on white.
- **File Hash Verifier** (`/tool/developer-utilities/file-hash-verifier/`). A local file hash, compared with a published digest. Large files are sliced. What you enter stays on your device.
- **Type Scale Generator** (`/tool/design/type-scale-generator/`). A modular type scale from a base size and a ratio, as rem values and CSS variables, with a warning when a step falls outside a readable band.
- **Matrix Calculator** (`/tool/math/matrix-calculator/`). Add, subtract, multiply, transpose, or invert a matrix. A product of mismatched shapes names both sizes, and the first legal product shows its first step.

### Changed

- **The home page fills the desktop row.** Category shelves are three equal tiles from 1024px wide, and See all sits next to the category name. Tools added in the last five days appear in a wide row that advances every few seconds and pauses while the pointer or keyboard is on it. The New badge leaves after five days, on the next visit as well as the next build.

### Fixed

- **The six new tools have their own install icons.** Triangle, sleep, shades, file hash, type scale, and matrix no longer share the generic spark.
- **Search keeps alias matches without growing the first download.** The name catalog is what a search fetches first. Tag and alias lists load only when the query is not already a tool name.
- **Each of the six new guides walks one example.** Triangle checks 3-4-5, sleep shows 11:15 pm, shades show the #3b82f6 contrast note, file hash shows the empty-file digest, type scale shows a 16px base at 1.25, and matrix shows the default product.
- **Triangle Solver angles add to 180.** Rounding no longer leaves a 1-3-3 triangle at 180.01°.
- **File Hash Verifier reports a file it cannot read.** The page no longer keeps the filename beside a blank digest.
- **Matrix Calculator keeps a very small typed entry.** A value such as 1e-9 is not rewritten to 0 before the arithmetic.
- **A bad color or type scale clears the previous result.** Copy CSS no longer copies a ramp that does not match the field.

## [beta-v12.2] - 2026-09-30

### Changed

- **Eighteen tools added since mid-August now say what they do not do.** Book Tracker, Breathing Circle, CIDR Calculator, Gears, Habit Streak Tracker, Hash Identifier, JSON Diff, Kinetic Sand, Regex Tester, Shop UPI Tally, Slime, Fidget Spinner, Split Bill, Statistics Visualizer, UPI MDR Estimator, UUID Inspector, What Is My IP, and Molecular Geometry Calculator each set a citation. That sentence is the `abstract` on the tool page structured data, and the "Does not:" line in llms-full.txt. The visible page copy is unchanged. The other 131 tools stay on the backlog.
- **A new tool declares the job it exists to do.** `job` on the tool config, or on a simulation manifest, records the intent, the user job, and how repeatable, interactive, private, and chat-replaceable the tool is. The 166 tools already in the catalog are on a frozen backlog and are unchanged. The backlog only excuses a tool with no `job` yet: a `job` that is present has to be one usable sentence, and the build fails until it is. Nothing on the page renders the field.

## [beta-v12.1.6] - 2026-09-30

### Changed

- **Tool pages drop the "When to send someone here" block.** The 17 tools that set a citation
  showed a short block above the More about row: what the tool is for, its privacy line and what
  it does not do. The block is gone from the page on phone and desktop, markup included, not
  hidden. The same words are now the `abstract` of the tool's SoftwareApplication structured data,
  and llms.txt and llms-full.txt still carry them, byte-for-byte as before. Those 17 pages are
  164 bytes smaller, and the stylesheet every tool page loads lost the block's rules. Apart from
  that, the version number in the site's version badge, the name of one script file the feedback
  page loads, and this entry, every page, llms.txt and llms-full.txt is byte-for-byte what it was.

## [beta-v12.1.5] - 2026-09-30

### Changed

- **The llms files read each tool from one place.** `llms.txt` and `llms-full.txt` now take every
  tool's name, blurb, address, privacy line and non-goal from one per-tool summary,
  `toolFacts()` in `src/lib/llms/facts.ts`. It gathers what the tool's own files already say (its
  config, knowledge and FAQ, its guide and its citation), with every address made by the URL
  builder. A committed copy of both files now sits next to the renderer, and a test compares the
  output to it byte for byte, so any change to either file shows up in the pull request. Apart
  from the version number in the site's version badge, the name of one script file the feedback
  page loads, and this entry, every page, llms.txt and llms-full.txt is byte-for-byte what it was.

## [beta-v12.1.4] - 2026-09-30

### Changed

- **Guide links come from the one URL builder.** Every link in the 145 guides, to the guide's own
  tool, to sibling tools and to categories, is now made by `src/lib/paths.ts` instead of being
  spelled by hand. A sibling tool is named by slug and its address is looked up in the registry
  while the site is built, so a typo'd or removed tool fails the build instead of shipping a dead
  link. The guide redirect table is built the same way. Apart from the version number in the
  site's version badge, the name of one script file the feedback page loads, and this entry, every
  page, link, sitemap, llms.txt and llms-full.txt is byte-for-byte what it was.
- **The URL lint is stricter.** It now covers `/guide/` paths too, and catches a path split across
  strings, one joined from an array, an absolute toytoolsapp.com address and a path on a line that
  starts with `*`. It reads each page file the way Astro does, so a link written between `//` or
  `/* */` in page markup, where they are plain text, is flagged like any other link. A test plants
  one after every place in every page file where the markup changes context and checks that it is
  caught. No guide is exempt any more. The only exceptions left are the offline page's inline
  script, the search index's link format, the shared text-tool widget, and the pomodoro timer and
  keep-screen-awake widgets.

## [beta-v12.1.3] - 2026-09-29

### Added

- **Shared links show a ToyTools card.** Every page's `og:image` and `twitter:image` now point at
  one branded 1200x630 PNG, `https://toytoolsapp.com/og.png`: the site mark, the name and the
  homepage line on the site's paper colour. They used to point at the SVG favicon by a relative
  path, which most link previews cannot use at all. There are no per-tool images.

### Changed

- **The service worker registers only on toytoolsapp.com, in the top window.** It now follows the
  same host rule as analytics, so a preview deploy, a mirror, a proxy host or a page framed by
  another site no longer installs one. Nothing changes for anyone on toytoolsapp.com or
  www.toytoolsapp.com, including the installed app, and no existing worker is ever removed.
- **One home for the site's identity, and one URL builder.** The production address, brand name,
  title suffix, X account and GA id live in `src/config/site.ts`, and the layouts, shared
  components, engines, sitemaps, llms files, manifests and redirect stubs make their tool,
  category and guide links with `src/lib/paths.ts`. A few places still spell the path themselves
  and are listed as known exceptions: the guide pages (moving in C4), the offline page's inline
  script, the guide redirect table, the search index's link format, the shared text-tool widget,
  and the pomodoro timer and keep-screen-awake widgets. The calculators that suggest a next tool
  now name it by slug, and a test checks each one is a real tool page. A new raw `/tool/` or
  `/category/` path, quoted or as a template, now fails the unit tests. Page titles, links, URLs,
  sitemaps, llms.txt and llms-full.txt are byte-for-byte what they were.

## [beta-v12.1.2] - 2026-09-29

### Changed

- **Google Analytics runs on toytoolsapp.com and nowhere else.** It used to load on any address
  except localhost, so a preview deploy, a mirror, a copy of the site on another host or a page
  framed by another site would all have reported as real traffic. It now loads only on
  toytoolsapp.com and www.toytoolsapp.com, in the top window. Local development and E2E runs stay
  excluded as before. The service worker, and so offline support, is unchanged everywhere.
- **The privacy page says exactly what analytics sees.** It now explains that the site hands
  Google Analytics page addresses without the query, that Google Analytics can still read the full
  address when it counts a Back-button return on its own, and that any address carrying a search
  parameter, such as the search page or a "Suggest it" link, is reported as a site search. It also
  names www.toytoolsapp.com alongside toytoolsapp.com. No other page changed.
- **The unused analytics event list and its `trackEvent` helper are gone.** Nothing ever called
  them. The three equalizer events are the only custom events and still fire as before.

### Fixed

- **Calculator inputs are kept out of the addresses the site gives Google Analytics.** Tools that
  keep their inputs in the address sent them to GA with every page view, and again as the referrer
  on the next page. The site now gives GA the address without the query or hash, for both, and
  keeps GA's automatic history page views off the address updates those tools make while you type,
  which had also been counted as extra page views. GA can still count a Back-button return from the
  full address by itself until that automatic measurement is switched off in GA admin.

## [beta-v12.1.1] - 2026-09-29

### Changed

- **llms.txt names every category.** Its summary sentence is now generated from the category list,
  so it covers physics, chemistry, applied math, music, fidgets, generators and productivity, which
  the hand-written version left out. The overview paragraph now names chemistry alongside the
  physics and applied math simulations. No page, URL or sitemap entry changed.
- **Deploys wait for the unit tests.** The deploy workflow runs vitest beside the build and only
  publishes once both pass, so a push to main with a failing test no longer ships.

### Fixed

- **Quality Guardian checks real pages again.** Its tool-page rules (SoftwareApplication schema,
  the tool page size warning, the FAQ cross-link) and the weekly Lighthouse picks matched the old
  plural /tools/ and /categories/ addresses, which only hold redirect stubs, so they checked
  nothing. They now select live /tool/, /category/ and /guide/ pages and skip stubs by structure,
  and every PR run fails if any of those rules stops reaching a real page. Category pages now get a
  CollectionPage and BreadcrumbList schema check too. Rerunning every validator against the build
  found no new failures on live pages.
- **The registry validator checks two more things.** A guide's URL prefix must be its own tool's
  category slug or segment (both styles stay, so no guide moved). A new tool must say what it does
  not do (a specific citation non-goal), which becomes its "Does not:" line in llms-full.txt; the
  149 tools that predate the rule sit on a frozen list that can only shrink.

## [beta-v12.1] - 2026-09-29

### Changed

- **Prep tools are slimmer on a phone.** The six /tool/prep/ pages are built to fit about one
  390x844 screen, with the result on or near the first screen. Measured widget
  height on a 390x844 phone, empty page, before and after: Prompt Packer 1.40 to 0.91 screens,
  Chat Export Cleaner 1.43 to 0.76, JSON to JSON Schema 1.24 to 0.72, JSON Schema Validator 0.77
  to 0.62, Context Fit Checker 0.72 to 0.45, llms.txt Generator 1.31 to 1.04.
- **Prompt Packer:** Role and Task stay open; Context, Constraints and Output format sit behind
  "More fields (3)", which opens itself when any of them holds text. The Markdown / Tags switch
  moved into the prompt's own header. On desktop the fields and the prompt sit side by side.
- **Chat Export Cleaner:** the six cleanup switches and four keep modes fold into one line that
  says what they are set to ("Cleanup: 6 of 6 on · Keep: Everything") and expands on tap. The
  cleaned text sits directly under the status line.
- **JSON to JSON Schema:** the explanation card and Technical details moved to "More about";
  Paste, Clear, Download and Sample share one row. Other JSON tools are unchanged.
- **JSON Schema Validator:** a Valid / Invalid badge right under the two boxes, the first three
  problems with "Show all (N)" for the rest, and Paste on the same row as Sample and Clear.
- **Context Fit Checker:** one result line ("~1,000 tokens · 0.8% of 128,000 · Fits") with the
  estimate label beside it. The window source and checked date moved to "More about".
- **llms.txt Generator:** Name, URL, Purpose and Tools stay open; Contact, Usage and Crawler
  policy sit behind "Optional (3)". On desktop the fields and the file sit side by side.
- **Copy stays in reach on a phone.** Prompt Packer, Chat Export Cleaner and llms.txt Generator
  pin Copy (and Download on llms.txt) to the bottom of the screen while the tool is in view.
- **The pinned bar never hides the field you are typing in.** Moving focus with Tab scrolls
  the field clear of the bar, so the focused box always starts above it (WCAG 2.2 Focus Not
  Obscured).
- **Box heights retuned.** Inputs open at three to six rows; results open at 12rem on a phone
  (they were 80px to 128px after beta-v12.0.2) and 16 to 20rem on desktop. All still resizable.
- Moved text is still on the page, under "More about", not deleted.

## [beta-v12.0.2] - 2026-09-27

### Changed

- **Textareas are resizable across the site.** Every text box in a tool pane can be dragged
  taller or shorter (never wider), between 5rem and 80% of the screen height, and still
  scrolls inside itself rather than growing as you type. The height moved from the pane to the
  textarea: panes used to force a fixed 280px box, so every field was 224px tall and could not
  be resized. Desktop fields now open at the viewport-based pane height (500px on a 1280x800
  screen); phones open at about a third of the screen (295px on a 390x844 phone), because touch
  resize handles are inconsistent.
- **Per-tool pane heights now take effect.** Prompt Packer, Chat Export Cleaner, JSON Schema
  Validator, Context Fit Checker, llms.txt Generator, JSON Diff and Hash Identifier already
  declared shorter panes; the old 280px floor overrode them. They now open at their declared
  heights (80px to 144px) and can be dragged taller.
- Text boxes outside the shared panes (for example Statistics Visualizer's value list) are
  resizable vertically by default unless the tool chose otherwise.
- **Kept fixed on purpose:** JSON Tree Viewer keeps its fixed, equal Input and Tree panes;
  Text Repeater keeps its fixed box; Notepad focus mode keeps its tall editor; Encoding Detector's hidden copy target is
  untouched; JWT Decoder keeps its compact 120px token field (now resizable). Printing still
  prints every box at full height.
- **Fixed:** Text Repeater's boxes had grown to the new viewport-based height (320px on desktop,
  295px on a 390x844 phone). Its panes size the boxes again as before, so the input is 180px and
  the result 224px on desktop and phones, both still not resizable.

## [beta-v12.0.1] - 2026-09-26

### Changed

- **Unique install-icon glyph per tool.** Every registry tool now resolves to a
  distinct glyph id (166 tools, 166 glyphs in use). Crowded families — cleanup
  brooms, prep checklists, hash digests, body-composition gauges, JSON braces,
  and the rest — get meaningful per-slug marks instead of sharing a shape and
  relying on hue-shift. Hue-shift remains secondary gradient polish. Spark stays
  the unknown-family fallback only. Regenerated `public/icons/tool/*` PNGs.

## [beta-v12.0] - 2026-09-25

### Added

- **Prep for a model**, at `/category/prep/`. Deterministic browser tools that prepare text before you paste it into a model. ToyTools does not run a model.
- **Prompt Packer**, at `/tool/prep/prompt-packer/`. Assembles role, task, context, constraints, and output format into Markdown sections or XML-style tags. Empty fields are left out. It does not write the prompt.
- **Chat Export Cleaner**, at `/tool/prep/chat-export-cleaner/`. Turns a copied transcript into plain text: timestamps, speaker labels, empty fences, and citation chips, with a choice to keep user turns, assistant turns, or code blocks. It says when a choice drops text. It does not rewrite the words.
- **JSON to JSON Schema**, at `/tool/prep/json-to-schema/`. Builds a schema from the types in one JSON example. It does not mark fields required or guess what a string means.
- **JSON Schema Validator**, at `/tool/prep/json-schema-validator/`. Checks JSON against the schema keywords this page lists, and names any keyword it does not check.
- **Context Fit Checker**, at `/tool/prep/context-fit-checker/`. Estimates tokens as characters divided by 4 and compares that with a context window copied from the vendor page named on the tool. It is an estimate, not a tokenizer count. No prices.
- **llms.txt Generator**, at `/tool/prep/llms-txt-generator/`. Writes a short site description in the same H1, blockquote, and H2 layout ToyTools publishes. Empty optional sections are left out. It does not claim that layout is an official standard.
- **Guides** for the six prep tools, under `/guide/prep/`. Each one says what the tool does, what it refuses to infer, and that ToyTools does not call a model.
- **`/llms-full.txt`.** One block per published tool, generated from the registry: URL, what it is for, the privacy claim that tool can actually make, and what it does not do. `/llms.txt` stays short and links to it.
- **When to send someone here.** Tools that set a citation show that block on the page. JSON Formatter, JWT Decoder, the hash generators, the word, character, and sentence counters, Password Generator, and UPI 1999 Split have one.
- **Crawler policy in `robots.txt`.** Public pages stay allowed for every crawler, and GPTBot, ClaudeBot, PerplexityBot, and Google-Extended are named so the file says so.

## [beta-v11.16.1] - 2026-09-25

### Fixed

- **Regex Tester nit cleanup (follow-up to #228).** Wire `PRIVACY_LINE` into the tool
  description (drop the dead partial import). Align guide privacy copy with the exact
  privacy line. Remove unused `kind: 'cap'`. Replace a flagged em dash in a lib comment.
  Move the Blob-Worker script into `src/lib/text/regex-tester.ts` (`workerSource`) so the
  Worker path has a single source. No new features.

## [beta-v11.16] - 2026-09-25

### Added

- **Regex Tester**, at `/tool/developer-utilities/regex-tester/`. Pattern, flags, and test text in; every match out with indices and capture groups explained. Optional replace preview with `$1` or named groups. Known-expensive shapes are refused, and any run that takes too long is stopped so the tab cannot hang. Test text is capped near 20,000 characters. What you enter stays on your device.

## [beta-v11.15] - 2026-09-25

### Added

- **Molecular Geometry Calculator**, at `/tool/chemistry/molecular-geometry-calculator/`. Bonding pairs and lone pairs in, VSEPR shape out. Steric number picks the electron geometry. Molecular shape ignores the lone pairs, so water is tetrahedral in its electrons and bent in its atoms at 104.5°. Both names stay on the canvas. The page only talks when they disagree. Drag turns the molecule. Methane, ammonia, CO2, SF4, XeF4, and SF6 are presets. What you enter stays on your device.

## [beta-v11.14.17] - 2026-09-25

### Fixed

- **Phase 3 SEO nit cleanup (follow-up to #225).** Remove leftover em dashes from
  character-counter and letter-counter Widget copy (limit-stat commas; empty frequency
  placeholders use `-`; comment ranges say "A to Z"). Sync password-generator privacy FAQ
  (`Is any of my data uploaded or shared?`) into knowledge `commonQuestions`. Put
  letter-counter `lc-faq-10` before `lc-faq-11`. Align hex guide Base64/URL related-tool
  link text with those tools' official `&` titles (tools themselves unchanged). Set
  `research/reports/graph.json` hex title to `Hex Encoder and Decoder` to match the shipped
  name. No new SEO, no Base64/URL renames, no regex tester.

## [beta-v11.14.16] - 2026-09-25

### Changed

- **Niche SEO Phase 3: text counters, savings and interest, hex, password, discount.**
  Head-match `Online` titles with em dashes removed for letter, sentence, and paragraph
  counters, savings goal, compound interest, password generator, and discount calculator.
  Hex tool renamed `Hex Encoder and Decoder` (no ampersand in name, title, guide title, or
  CTA) with `Hex Encoder Decoder Online`. Every scoped tool and guide description now ends
  on the exact privacy line, and each tool has a privacy FAQ ending on that line, synced to
  commonQuestions (new FAQs for letter counter, savings goal, compound interest, hex, and
  discount). Compound interest formula example moved out of the meta into a new FAQ.
  Compound interest and savings goal metas keep "interest growth" and "save" so the
  search-alias targeting floor stays at 100%.
  Sentence and paragraph counters gain relatedTools (word, paragraph, letter / sentence,
  word, line). Password and random string generators now pair both ways in usedWith.
  Character counter and emergency fund keep their titles (privacy FAQ and guide meta only).
  Content-only; no Widget, runtime, or hub page changes.

## [beta-v11.14.15] - 2026-09-25

### Changed

- **Mobile Play Phase 4: slim first screens for app-like tools.** Habit (#211) was the
  reference. Book Tracker closes Add by default, parks rating/note under optional extras and
  per-card Details (status + progress stay primary), and keeps Export/Import on the tool screen.
  Todo parks Full Screen / Remove Distractions / Keep Awake behind Focus tools (wake timer stays
  visible when active). Notepad keeps Paste/Copy + Export/Import above the note; Download TXT,
  Clear, and focus modes sit under More tools; phone notepad min-height drops to 220px. Habit
  untouched. Pomodoro left as-is (timer-first after Phase 3). No KnowledgeDrawers / SEO rewrites.

## [beta-v11.14.14] - 2026-09-24

### Changed

- **SEO Phase 2: Equalizer, Crystal Field, Unit Circle.** Equalizer head-match
  `Music Equalizer Settings Online`, privacy-line tool and guide descriptions,
  how-to FAQ plus privacy FAQ ending on the exact privacy line, and guide ATF
  with definition, one-band habit, and early tool CTA. Crystal Field online
  title and privacy-line descriptions, definition-first guide ATF, and a
  crystal→Newman `usedWith` edge (Newman already lists crystal; left untouched).
  Unit Circle interactive H1/title/tagline, privacy-line description, guide ATF
  CTA to the interactive calculator, and an interactive-calculator FAQ.
  Content-only; no Widget or runtime changes.

## [beta-v11.14.13] - 2026-09-24

### Changed

- **SEO Phase 1e: Fidgets hub + seven tools.** Hub headline `Online Virtual Fidget Toys`,
  privacy-line description and virtual-fidget intro; tool head-match titles and privacy-line
  descriptions for pop-it, spinner, gears, switch-board, kinetic-sand, slime, and
  breathing-circle (kills spinner "Spin Fidget Web", slime doubled Online / Spime, gears
  "Gear Ratio Simulator" lead). relatedTools stay in the fidget family only. One privacy or
  virtual/online FAQ per tool with the exact privacy line, synced to commonQuestions.
  Content-only; no Widget, Feel, or runtime changes.

## [beta-v11.14.12] - 2026-09-24

### Changed

- **SEO Phase 1d: JSON Formatter.** Head-match title `JSON Formatter Online`,
  privacy-line description (keeps "pretty print" / "prettify" so the search-alias
  targeting floor stays at 100%) for format/beautify intent, convert how-to and
  privacy FAQ (9 total) synced to commonQuestions, and guide Quick Answer ATF
  that leads with pretty-print semantics plus an early tool CTA. Content-only;
  no Widget or runtime changes.

## [beta-v11.14.11] - 2026-09-24

### Changed

- **SEO Phase 1c: Frequency and Period Calculator.** Head-match title
  `Frequency and Period Calculator Online`, privacy-line description (keeps
  "cycles per second" so the search-alias targeting floor stays at 100%) and
  convert tagline for frequency-to-period intent, convert how-to FAQ (5 total)
  synced to commonQuestions, and guide Quick Answer ATF that leads with T = 1 / f
  plus an early calculator CTA. Content-only; no Widget or runtime changes.

## [beta-v11.14.10] - 2026-09-23

### Changed

- **SEO Phase 1b: Keep Screen Awake.** Head-match title `Keep Screen Awake Online` (em dash
  removed), privacy-line description (adds "to prevent sleep" so the search-alias targeting
  floor stays at 100%) and tagline for online intent, browser / Wake Lock / mobile / privacy
  FAQ (11 total) synced to commonQuestions, and guide Quick Answer ATF that leads with the
  keep-screen-awake-online job plus an early tool CTA. Content-only; no Widget or runtime
  changes.

## [beta-v11.14.9] - 2026-09-23

### Changed

- **SEO Phase 1a: Newman Projection Calculator.** Head-match title and privacy-line
  description for practice intent, draw + exam-mistakes FAQ (10 total), definition-first
  guide ATF with early calculator CTA, and a light usedWith edge to crystal-field
  splitting. Content-only; no Widget or runtime changes. Categories intro already
  highlights Newman, left unchanged.

## [beta-v11.14.8] - 2026-09-23

### Changed

- **SEO Phase 0: crawl hygiene.** Every live tool now has a `/tools/{segment}/{slug}/` noindex
  meta-refresh stub to its canonical `/tool/...` URL (GitHub Pages cannot emit HTTP 301; stub +
  canonical is the permanent equivalent). Historical extras stay: pre-rename `/tools/developer/*`,
  Case Converter, and first-day single-segment routes. Legacy `/tool/developer/{json-*}` and the
  other eight developer tools that existed at the segment rename already redirect to
  `developer-utilities`; plural `/tools/developer/{same nine}` stubs are added so those paths do
  not 404. Content manifest / sitemap registry continue to emit only canonical `/tool/...` paths
  (no `/tools/`, no `/tool/developer/`). No intentional dual tree; tool pages unchanged.

## [beta-v11.14.7] - 2026-09-23

### Changed

- **SEO: drop listing Install.** Home shelves and category AppTiles are a single link to the
  tool page (icon + title/meta). Crawlable `?install=1` sibling links are gone from listings.
  Tool-page InstallButton and `?install=1` deep-link behavior stay for bookmarks and the tool UI.

## [beta-v11.14.6] - 2026-09-23

### Changed

- **Store-style home category shelves.** Homepage CategoryIndex is horizontal AppTile
  shelves (one row per category: title, count, See all → `/category/{slug}/`, scroll of
  highlight tiles). Prefers `category.highlights`, falls back to the first three tools —
  does not dump the catalog on the home HTML budget. Favourites/Recent stay chip rows.
  Platform strip is collapsed below "Browse all tools"; `/platform/` and `/architecture/`
  links remain. Closed ToolDirectory, WebSite schema, and crawlable links unchanged.

## [beta-v11.14.5] - 2026-09-23

### Changed

- **Store-style category listings.** Category pages render a grid of AppTiles (icon, name,
  tagline, optional New badge, Install) instead of compact text rows. Pattern sections and
  tool-group chips stay. Install deep-links to the tool with `?install=1`; the tool page
  InstallButton auto-opens the native prompt or sheet once, then strips the query so refresh
  does not re-open. Listing pages do not mount multi-instance InstallButton IDs.

## [beta-v11.14.4] - 2026-09-22

### Changed

- **Footer branding.** Removes the Indian flag and “Made in India” badge from the site footer.

## [beta-v11.14.3] - 2026-09-22

### Added

- **Phase 3 backup audit.** Always-visible Export JSON / Import JSON on Notepad, Todo List,
  and Pomodoro Timer (Habit/Book footer pattern). Covers the real `toytools.*` dot-namespace
  keys Settings global `toytools:*` backup may miss: `toytools.notepad.note`,
  `toytools.todo.tasks`, and `toytools.pomodoro-timer.settings|prefs|stats`. Controls stay on
  the tool screen — never behind More about, Details, Customize, or menus. Focus/fullscreen
  unchanged. Pomodoro skips ephemeral timerstate. First-screen slim waves for these three
  remain out of scope.

## [beta-v11.14.2] - 2026-09-22

### Changed

- **Habit Streak Tracker** first screen is slim on phones: date, checklist, check-in, and
  always-visible Export JSON / Import JSON. Cue, identity, stack, heat map, and archive/delete
  stay under each habit's Details (not deleted). Add habit keeps name + color up front; cue and
  identity fold under an optional disclosure. Show archived lives under Manage. Desktop layout
  stays the same patterns; streak and check-in logic unchanged. FAQ/guide/knowledge untouched.

## [beta-v11.14.1] - 2026-09-22

### Changed

- **Mobile More about.** On phone widths (under 640px), Zone C (KnowledgeDrawers) collapses
  behind one "More about" control so tool pages feel app-first. Desktop keeps the drawer row
  fully visible. FAQ, guides, concept H2s, related links, and JSON-LD stay in the first HTML
  response — folded, not removed or JS-fetched. Visiting `/path#faq` on a phone opens More about
  and the FAQ drawer. Tool critical-path total budget 60 KB → 61 KB gz for the
  ~0.2 KB shell on every tool page (json-tree-viewer sat on the previous ceiling).

## [beta-v11.14] - 2026-09-19

### Changed

- **Payment tools on desktop** are two equal halves. UPI 1999 Split: amount and split on the left, payee and Copy ₹1,999 on the right. Rule of 72, UPI MDR Estimator, and Split Bill: form on the left, filled result on the right. Shop UPI Tally: month total on the left, add-receipt pane on the right. Phone stacks stay the same.

## [beta-v11.13] - 2026-09-19

### Changed

- **Calculator fields on desktop** stop stretching across the pane. Numeric SmartInput rows and ledger number inputs cap at `--width-control` (28rem) from 1024px. Shared calculator widgets with one or two fields use a 1-1 split instead of 3-2. What is my IP has no form, so it uses 1-1 as well. Tip, tax, discount, margin, markup, and percentage keep 3-2 (three or more controls) and pick up the same field cap.
- **Shop UPI Tally** amount field uses the same desktop control width.

## [beta-v11.12] - 2026-09-19

### Changed

- **Calculator amount chips** (finance, CIDR, macros, tip, discount) are quiet text, not hollow boxes. The current value is accent-colored. Shop UPI Tally actions match the other tool buttons.

## [beta-v11.11] - 2026-09-19

### Changed

- **UPI 1999 Split** is one ledger instead of a pay block stacked on a calculator. On a phone: the split, then the amount, then the payee. On desktop the payee sits under the split, beside the amount. Amount chips (2,000 / 5,000 / 10,000) are quiet text, not hollow boxes. The rupee field drops the currency toggle and the plus/minus steppers. Open UPI app matches the other tool actions.

## [beta-v11.10] - 2026-09-19

### Changed

- **UPI 1999 Split** puts Pay next chunk (payee, Open UPI app, tick) above the calculator on a phone, so the pay step is on the first screen. On desktop it stays under the split.

## [beta-v11.9] - 2026-09-18

### Changed

- **Calculator tools** are a ledger instead of two captioned cards. Finance, health calculators, date and time, math, network, the number family (tip, tax, discount, margin, markup, percentage), design (aspect ratio, px to rem, px to dp, color format, color contrast), What is my IP, and Shop UPI Tally share one surface: the number, a few supporting rows, and one insight sentence stay open. Timeline, assumptions, milestones, related tools, and the explanation fold into a single "How this was worked out" disclosure. Insight lines use a left stripe, not a filled tile. On a phone the answer stacks first. Copy still lives in the action row. Text-window tools (encode, hash, JSON) keep their two panes.
- **Money & Finance** (and other category listings) use each tool's tagline on the category page, not the long meta description, so the directory reads as a list rather than a stack of paragraphs.

## [beta-v11.8.1] - 2026-09-18

### Added

- **UPI 1999 Split** shows one next unpaid chunk and an optional UPI app link. The tick is your own mark, not a bank receipt.

## [beta-v11.8] - 2026-09-18

### Added

- **UPI MDR Estimator** (`/tool/finance/upi-mdr-estimator/`). Amount and kind, then one result: MDR rupees, not a customer fee, and not a tax. At 2000 or less the MDR is zero for every kind. Ordinary above 2000 is 0.4 percent, and from 75000 the MDR is 300 rupees. Essential above 2000 is a flat 5 rupees. Capital market above 2000 is 0.02 percent, capped at 300 rupees. Small merchant is zero at any amount in this toy, and the page says real status depends on the bank. The guide carries the 15 Sep 2026 PIB note. What you enter stays on your device.
- **Split Bill** (`/tool/finance/split-bill/`). A dinner split. Bill total, 2 to 30 people, optional tip 0 to 30 percent. Shows the total with tip, the people count, and one line for what each person pays. The last person is stated once when leftover paise remain. No accounts and no name list. Not a UPI fee tool. What you enter stays on your device.
- **Shop UPI Tally** (`/tool/finance/shop-upi-tally/`). Add a receipt and see this local calendar month total, and how far it sits from 1,00,000 rupees. Storage key `toytools.shop-upi-tally.v1`. Export and import JSON. The month rolls on the local calendar month. Recent receipts stay collapsed: a count, plus the latest few. The caution stays visible: this is your own tally, not your bank or NPCI category. Crossing or staying under 1,00,000 here does not change merchant status. Clearing site data deletes it. What you enter stays on your device.
- **Craft (orientation):** `upi-mdr-estimate`. A merchant quote can look like a tax the customer must pay. The line names the charge and stays a merchant-side figure, not a tax.
- **Craft (verification):** `bill-split-fair`. Shares that round on their own stop adding up. The last person takes the leftover paise, and the line stays quiet when the total already divides evenly.
- **Craft (orientation):** `shop-upi-tally`. A month total near 1,00,000 looks like a status switch. The page says the line does not change bank or NPCI status.

### Changed

- **UPI 1999 Split** groups identical amounts into one line. At 2000 or less: one payment of that amount, nothing to split. Above 2000: for example 2 times 1,999, then 1,002, and 3 payments, plus one line that the parts sum to the input. A clean divide is "5 × ₹1,999" only. No row per chunk.

## [beta-v11.7] - 2026-09-18

### Added

- **UPI 1999 Split** (`/tool/finance/upi-1999-split/`). A meme calculator, not a payment app and not advice. Type whole rupees. At 2000 or less the page says one payment and nothing to split. Above 2000 it lists locked chunks of 1999 plus a remainder that sums to the input, for example 1999 + 1999 + 1002 = 5000. Totals above 10,00,000 are refused. What you enter stays on your device.
- **Craft (orientation):** `upi-split-meme`. A viral claim says a UPI payment above 2000 rupees is taxed, so a chunk list looks like a way to dodge a fee. The page says that claim is false, says a customer does not owe the tax, and shows the chunks still add up to the same total. It does not help anyone evade a rule.

## [beta-v11.6] - 2026-09-18

### Added

- **JSON Diff** (`/tool/developer-utilities/json-diff/`). Paste JSON on the left and the right.
  Both sides are parsed. If either side is not valid JSON, the page names that side and the
  parse error, and it does not invent a diff. If both are valid, the page lists added, removed,
  and changed paths. Object key order does not count. Array order does. Numbers compare
  numerically, so 1 and 1.0 are equal. Strings, booleans, and null compare strictly. Both panes
  empty is a quiet empty state, not an error. What you enter stays on your device.
- **Craft (verification):** `json-structural-diff`. Reordered keys, 1 versus 1.0, or spacing all
  look like a change in a line diff. The result says the text differs and the values match, and
  stays quiet when the paste is already identical, empty, invalid, or a real path change.

## [beta-v11.5] - 2026-09-18

### Added

- **Hash Identifier** (`/tool/developer-utilities/hash-identifier/`). Paste a digest, or up to
  20, one per line. Each line is named by length: MD5 (32 hex), SHA-1 (40), SHA-256 (64),
  SHA-512 (128), or CRC32 (8). A length that matches more than one algorithm says so. A length
  that matches none is truncated or unknown, with no guess. A `sha256sum` line (`hex  filename`
  or `hex *filename`) has the filename stripped, and the result line says so. Verify mode hashes
  pasted text or a local file in the browser, with the algorithm you pick or the one inferred
  from the digest. A case-only difference is still a match. A SHA-1 length checked as SHA-256
  is named as a length problem, not a corrupt file. File bytes are read with FileReader and
  never uploaded. What you enter stays on your device.
- **Craft (verification):** `hash-identify-verify`. A filename glued to a digest, a SHA-1
  length checked as SHA-256, or a case-only difference all read as a broken file. The result
  line names the one that happened and stays quiet when the paste is already clean.

## [beta-v11.4] - 2026-09-18

### Added

- **UUID Inspector** (`/tool/generate/uuid-inspector/`). Paste one UUID, or up to 50, one per
  line. Each line is marked valid or invalid, with the version (nil, max, v1 through v8, or
  unknown), the variant (RFC 4122, or NCS, Microsoft, or future when the bits say so), and a
  one-line reason when it is not a UUID. Hyphenated and 32-hex forms are both accepted. Version
  1, 6, and 7 show the encoded timestamp in UTC. Version 4 does not get a timestamp. Nil and max
  are called out as special values, not as a normal version 4. Runs entirely on your device.
  What you enter stays on your device.
- **Craft (verification):** `uuid-version-check`. A version 4 UUID looks fine to a human even
  when a system wants version 7. Expected version flags that mismatch and stays quiet otherwise.

## [beta-v11.3] - 2026-09-18

### Added

- **Book Tracker** (`/tool/productivity/book-tracker/`). A private shelf for books you want,
  are reading, or have finished. Title is required. Author, a 1-5 rating, and a short note are
  optional. Progress 0-100 only while reading. Finished sets progress to 100 and leaves the
  Reading filter. Up to 200 books, with filters and search. Export and import JSON. Import
  merges on title plus author (case-insensitive) so the same file does not duplicate rows, and
  header aliases keep ratings. Confirm before a full replace. Runs entirely on your device.
  What you enter stays on your device.
- **Craft (orientation):** `book-shelf-local` - a private shelf against Goodreads and StoryGraph
  account walls, with no signup and no sync.

## [beta-v11.2.2] - 2026-09-18

### Fixed

- **Retired URLs no longer 404.** Developer guides that moved from `/guide/developer/` to
  `/guide/developer-utilities/`, the pre-June plural `/tools/` and `/categories/` paths, the
  deleted Case Converter URLs, and three retired sitemap filenames (`/sitemap-0.xml`,
  `/sitemaps/faqs.xml`, `/sitemaps/languages.xml`) now serve a noindex meta-refresh stub with a
  canonical to the page that replaced them. Stubs are not in any sitemap. The 29 deleted locale
  landings stay 404; they were already noindex.


## [beta-v11.2.1] - 2026-09-16

### Added

- **Habit Streak Tracker e2e.** Tool-level Playwright coverage on Chromium and Pixel 5 for
  consecutive-day streak increment, miss-reset (current clears, longest stays), the eight-active
  habit cap, and export/import JSON round-trip. Closes the interactive gap left by discovery-only
  bumps for the beta-v11.2 tool.


## [beta-v11.2] - 2026-09-16

### Added

- **Habit Streak Tracker** (`/tool/productivity/habit-streak-tracker/`). Track up to eight daily
  habits with binary local-date checks, honest current/longest streaks, a 12-week heat grid,
  soft archive, and export/import JSON. Optional cue, identity, and stack notes. Starter chips
  and encouraging recovery copy after a miss. What you enter stays on your device.
- **Craft (orientation):** `habit-loop-encourage` - cue→response→reward loop, honest streaks, and
  never-miss-twice recovery on-device, against signup/cloud/guilt-dashboard incumbents.

### Changed

- **Search index ceiling.** Client search payload limit moved from 41.7 KB to 41.9 KB for the
  Habit Streak Tracker entry, with a thin keyword list. Catalog growth, not alias bloat.
- **Tool CSS budget.** Per-tool render-blocking CSS ceiling moved from 16 KB gz to 18 KB gz.
  Productivity pages hoist every productivity Widget stylesheet via the segment glob; the fifth
  stateful tool needed headroom on that shared sheet total.



## [beta-v11.1.1] - 2026-09-15

### Changed

- **GSC deep-page SEO content.** Titles, metas, FAQs, knowledge primaryConcepts/summaries, and
  relatedTools swaps for text-compare, find-replace, uppercase-converter, random-name-picker,
  random-string-generator, emergency-fund-calculator, rot13 (guide+tool), unit-circle (guide+sim),
  character-counter (guide+tool), and word-counter (guide+tool). Privacy line exact on metas.
  Content-only; no widget or sitemap changes.

## [beta-v11.1] - 2026-09-15

### Added

- **Statistics Visualizer** (`/tool/math/statistics-visualizer/`). Paste a list of numbers for
  mean, median, mode, quartiles, variance, and standard deviation (sample or population). A
  histogram and box plot draw together on the same scale so skew and Tukey outliers are visible,
  not only a table of cards. Runs entirely in the browser; the paste is never uploaded.
- **Craft (orientation):** `stats-shape` — incumbents dump summary rows with no chart and often
  upload the paste. The thoughtful touch is the combined on-device histogram + box plot against
  that table-only / server-upload pattern. RIE had no `userFailures` seed; this craft is named
  from incumbent weaknesses, not invented task failures.

### Changed

- Visualization contract gains a `histogram` kind (optional five-number `box`) so descriptive
  statistics can emit shape without calculator-side SVG.
- Smart text fields may set `multiline` to render a textarea for paste-friendly input.
- **Search index ceiling.** Client search payload limit moved from 41.5 KB to 41.7 KB
  for the Statistics Visualizer entry, with a thin keyword list. Catalog growth, not alias bloat.

## [beta-v11.0.1] - 2026-09-15

### Fixed

- **`/sitemap.xml`.** Serves the same sitemap index XML as `/sitemap-index.xml` with
  `Content-Type: application/xml`, so crawlers that probe the conventional path no longer get the
  HTML 404 shell. `robots.txt` and Quality Guardian still require `sitemap-index.xml`; buckets are
  unchanged.


## [beta-v11.0] - 2026-09-11

### Added

- **Network engine.** IPv4 CIDR math on the shared experience calculators, plus a lookup
  namespace for public address checks. First tools:
  - **What Is My IP** (`/tool/developer-utilities/what-is-my-ip/`): public IPv4 and IPv6
    from an IP echo your browser asks. CGNAT and dual-stack paths are named so the wrong
    family is not copied into a v4-only form.
  - **CIDR Calculator** (`/tool/developer-utilities/cidr-calculator/`): network, broadcast,
    usable range, subnet mask, and wildcard from a CIDR or a dotted mask. `/31` and `/32`
    follow RFC 3021 instead of the minus-two host rule. Pasting a host like `192.168.1.50/24`
    offers the canonical network address.

### Changed

- **Beta.** The site leaves alpha. Experimentation is over; the version badge now greets
  beta testers instead of warning that a UI revamp is still in progress.
- **Fidget icons.** Spinner, gears, kinetic sand, slime, and breathing circle no longer
  share the bubble-row mark. Each toy has its own glyph on the home screen and in search.
- **Search index ceiling.** The client search payload limit moved from 41 KB to 41.5 KB
  for the two new network entries, with thin keyword lists. Not an alias-bloat raise.

## [alpha-v10.9] - 2026-09-09

### Changed

- **Slower swipe speed.** Gears and Spinner now go from 0.05× to 2×. The old floor of 0.5×
  still felt fast; the slow end is a lazy coast. A flick still launches, then the cap holds
  the turn down.
- **Kinetic Sand tray.** Flattening used to drain the pile to a film. Displaced grains stay
  in the tray, the packed floor is thicker, and the mound is taller, so a flatten is still
  a slab you can dig.
- **Tilt to pour.** On a phone, Kinetic Sand reads the gyroscope after a touch or Play and
  grains run downhill. The reading stays on the device. Drag still works on a desktop.

## [alpha-v10.8] - 2026-09-09

### Changed

- **Subtle haptics.** Every fidget cue is a single 16-18ms tap. The old multi-pulse rumbles
  on pop, slime, sand, spinner, and gears were too harsh on a phone. Ticks while spinning
  are spaced further apart so they stay a tap, not a buzz.
- **Material sounds.** Gears tick as metal, the spinner as plastic. Sand, slime, pop, and
  switch keep their own grain, squish, rubber, and click.
- **Swipe speed.** A slider on Feel settings and on Gears / Spinner (0.5× to 2×) sets how
  far one swipe coasts and how strong the matching tick and haptic are. Dragging the right
  gear now follows the finger; the left turns the other way so the mesh stays locked.

## [alpha-v10.7] - 2026-09-09

### Changed

- **Play chrome stays off the toy.** Exit and Mute sit in a reserved row above the fidget
  stage instead of floating on the canvas. Kinetic Sand Reset pile and Slime Release sit
  below the canvas instead of covering it.
- **Slime squish.** Grab plays a downward blorp and a longer haptic rumble; pulling keeps
  a quieter pulse; release snaps. The old `soft` sine sat too low to hear on most speakers.
- **Spinner and Gears flicks.** One swipe is read over the whole stroke, not the last
  frame, then boosted so a short flick can carry several rotations. Friction is lower so
  the coast is smooth instead of stopping in a tenth of a second. A swipe through the hub
  no longer jumps a half turn.
- **Fidget haptics.** Pop, click, tick, grain, and breath cues use multi-pulse patterns
  so a phone can actually feel them. Spinner and gears scale the pulse with speed and
  add a launch rumble on flick.

## [alpha-v10.6] - 2026-09-09

### Changed

- **Gears mesh.** The driven gear now starts half a tooth out of phase, and teeth are
  trapezoid (wide root, narrow tip) so a tooth sits in the other gear's gap instead of two
  valleys facing each other. Stroke is thinner so the fill, not the outline, defines the lock.
- **Fidget sound and haptics.** Kinetic Sand rustles and rumbles while you drag (it was silent
  on poke). Named cues are louder and longer; haptic pulses start at 22ms so a phone can feel
  them (the old 8-12ms ticks were swallowed). Spinner ticks and Breathing Circle phase changes
  now pulse as well. Audio unlocks on the first touch so the first cue is not eaten by autoplay.

## [alpha-v10.5] - 2026-09-09

### Added

- **Shared Feel play mode.** Play hides tagline, trust, knowledge, and footer so a fidget stage
  fills the screen under the tool name. Exit (48px) and Escape leave. Mute stays in the corner.
  Pop It Infinite mode uses this shell; Exit is visible on phones. Switch Board gets Play too.
- **Gears** (`/tool/fidget/gears/`): two meshing gears on Feel. Tooth count owns radius so the
  pair cannot overlap without meshing. Live ratio, Reset layout, reduced-motion Step.
- **Fidget Spinner** (`/tool/fidget/spinner/`): flick velocity (not drag distance), ticks from
  angle, rest threshold so the loop actually stops.
- **Kinetic Sand** (`/tool/fidget/kinetic-sand/`): column pile you drag. Reset pile restores a
  packed mound. Feel intensity picks column count.
- **Slime** (`/tool/fidget/slime/`): one blob to poke and pull. Release unsticks a missed
  pointerup.
- **Breathing Circle** (`/tool/fidget/breathing-circle/`): named Box, 4-7-8, and Coherent
  presets. Play session uses the dark overlay surface.

### Changed

- Pop It and Switch Board Feel strip, settings link, and play chrome live in `FeelWidget`.
- Breathing Circle seed now proposes the existing Feel engine instead of a missing sound engine.
- Feel play Exit uses safe-area insets and stays at the 48px touch target; Pop It Infinite copy
  says Exit or Escape. Gears pulse on tooth-pass; spinner reduced-motion nudges; slime Release on
  stuck grab; Breathing Circle exit fades with `FADE_SECONDS`. Kinetic Sand meta rewritten.

## [alpha-v10.4] - 2026-09-08

### Added

- **Author entity.** JSON-LD on every indexable page names a `Person` (`https://toytoolsapp.com/#atharva`) and an `Organization` with that person as `founder`; tool `SoftwareApplication` and guide `Article` schema point at those `@id`s rather than restating a nameless publisher. A "Made by Atharva" line with X and LinkedIn stays in the footer HTML (and "Built by Atharva." on `/platform/`) so models can read it; it is not painted.
- **ToyTools on X.** The "Powered by ToyTools" signature on tool pages, the homepage, and `/platform/` is followed by [@ToytoolsApp](https://x.com/ToytoolsApp) with the X logo. Organization schema `sameAs` and `twitter:site` name the same account.
- **Core tools in `llms.txt`.** Twenty-five absolute tool URLs sit above the category list, so an agent that only reads that file can land on a specific tool instead of a category hub.

### Changed

- **One privacy sentence.** Banners, the footer "Private" tooltip, generator and JWT footers, the privacy page lede, `llms.txt`, and schema descriptions now share "Runs entirely on your device" plus a no-upload sentence
- **Related tools are three named links.** Zone C shows the three nearest siblings in the open, not a closed drawer and not a category dump. GroupSwitcher members stay out of that list because they already have pills.
- **Thicker calculator metas.** Percentage, discount, tip, tax, margin, compound interest and Rule of 72 descriptions now carry the formula, one worked example, and the privacy line, inside the 160-character cap. Tools that had no tagline got a one-line job statement so the fold stays a single line. Tool cards paint that tagline rather than the meta, so `/search/` stays inside its HTML budget.

## [alpha-v10.3] - 2026-09-08

### Added

- **Switch Board** (`/tool/fidget/switch-board/`): sixteen latching toggles on the Feel engine.
  Optional click sound and haptics (independent, same prefs as Pop It). All off clears a mixed
  board without a reload. Keyboard: one tab stop, arrows move, Space or Enter flips. Guide, FAQ,
  and knowledge ship with the tool.

### Changed

- **Pop It** SEO: SERP-backed copy (virtual bubble wrap vs Pop It, synthesised sound, fidget loop
  vs timed games), tighter title, `no download` in the meta description, and search aliases
  (`pop it online`, `virtual pop it`, `fidget pop it`, `bubble pop`, `digital pop it`,
  `pop it fidget toy`). Related tools now include Switch Board.
- Fidget research seeds now propose the existing `feel` engine instead of missing `motion` /
  `haptics` engines, so the roadmap scores Feel reuse honestly.
- Client search index payload cap 40 KB → 41 KB. A new catalog entry is about 170 bytes even with
  a thin keyword list; Switch Board consumed the remaining slack. Keyword lists were trimmed first.

## [alpha-v10.2.1] - 2026-09-08

### Fixed

- **Pop It** Infinite mode pop visuals: dynamically appended bubbles never received Astro scoped
  CSS (`data-astro-cid`), so press state updated but the raised/flat look did not paint. Bubble
  styles are now global class rules so Infinite pops stay visible.
- **Pop It** finite board is no longer scrollable (`overflow: hidden`); only Infinite mode unlocks
  board scrolling and scroll-append.

### Changed

- **Pop It** Infinite chrome is board-only: mode toggles, Exit button, Reset/status bar, Feel
  settings link, and local Feel strip are all hidden. Exit with Escape. Finite page keeps those
  controls. FAQ, guide, and e2e (chromium + pixel5) updated for the contract.

## [alpha-v10.2] - 2026-09-08

### Added

- **Pop It** Infinite mode: one control turns on fullscreen chrome and the infinite scrolling
  board together. Default stays a finite 4x3 field with no scroll-append. Exit via Exit Infinite or
  Escape restores the finite board and normal chrome. Scroll-load appends rows only while Infinite
  mode is on (scroll listener, capped for Feel and page budget). Scroll listener only.
- **Pop It** local Sound and Haptics toggles under the board, writing the same `feel.sound` /
  `feel.haptics` prefs as Settings → Feel so both stay in sync. In Infinite mode the strip is tucked
  under the overlay so it is reachable without always-visible clutter.

### Changed

- **Pop It** Reset craft: clears every loaded bubble and scrolls the board scroller back to the top.
  Documented in the guide and FAQ. Board-clear no longer auto-appends rows outside Infinite mode.
- E2E on chromium and pixel5: finite default, Infinite mode on/off, scroll-load only in Infinite,
  Reset, Feel cues, and local toggles syncing prefs.

## [alpha-v10.1.2] - 2026-09-08

### Changed

- **Pop It** SEO/GEO copy now leads with free, no-download, no-account positioning: meta title and
  description, Guide quick answer, and knowledge summary call out that the board runs in the tab
  with nothing uploaded.
- **Pop It** FAQ and knowledge add visitor questions for what a virtual Pop It is, whether it is
  free / needs a download, and whether it works on a phone; reduced-motion and Feel override wording
  stays aligned with the must-fix behavior (`motionAllowed` / Settings → Feel).

## [alpha-v10.1.1] - 2026-09-08

### Fixed

- **Pop It** first-pop feedback no longer drops silently when the Feel chunk is still attaching:
  `TT.feel` is resolved synchronously when already ready, otherwise the first gesture cue is queued.
- **Pop It** bubble transitions follow `ToyTools.feel.motionAllowed()` (Settings → Feel), so Full /
  Reduced overrides are not ignored by a CSS-only `prefers-reduced-motion` media query.
- E2E coverage for Pop It on chromium and pixel5: pop → pressed + `.is-popped`, second activation is
  a no-op for remaining/status, Reset restores all 12 and "12 ready".

## [alpha-v10.1] - 2026-09-08

### Added

- **Fidgets category** (`/category/fidgets/`) with segment `fidget`, the home for sensory toys on
  the Feel engine.
- **Pop It** (`/tool/fidget/pop-it/`): a mobile-first 4×3 bubble board. Tap to pop, see the deflated
  state, and use **Reset board** to continue without reloading. Sound and haptics go through
  `ToyTools.feel` (respecting Settings → Feel); haptic rejection never breaks the pop animation;
  an already-popped bubble ignores a paired press+release.
- Guide, FAQ and knowledge for Pop It, including how sound and haptics stay independent.

## [alpha-v10.0] - 2026-09-08

### Added

- **Feel platform**, a shared client runtime for fidget tools: motion, sound and haptics behind one
  `ToyTools.feel` namespace. Research proposed separate `motion` and `haptics` engines; shipping those
  as two incomplete engines would freeze the wrong seams (sound and haptics must mute independently,
  and motion must honour `prefers-reduced-motion` plus a user intensity/override). One cohesive Feel
  surface is the choice so Pop It and the rest of the fidget wave call the same API.
- **Lazy runtime registration** matching the existing engine loader pattern
  (`src/lib/runtime/engines/feel.ts` + `ENGINE_LOADERS.feel`), so non-fidget pages do not download
  Feel code.
- **Motion helpers** on the same surface: spring steps, friction/momentum, velocity clamp, and an
  rAF loop that no-ops when reduced motion wins. Intensity (`low` / `medium` / `high`) scales those
  helpers without a second engine.
- **Settings → Feel**: Sounds, Haptics (opt-in, off by default), Motion intensity, Reduced motion
  (system / full / reduced), plus test buttons. Prefs live under `toytools:prefs` as `feel.sound` /
  `feel.haptics` / `feel.motion` / `feel.intensity`.
- **Shared `FeelWidget.astro` shell** for upcoming fidget boards. No fidget tool pages in this
  release. Pop It is next.

### Changed

- `check:engines` no longer counts zero-tool engines toward the isolated-engine ceiling. An engine
  with no pages is infrastructure awaiting a first consumer, not a reader dead-end; the ceiling
  stays at 1 (`finance`).
- The platform page links an engine category only when that category exists, so Feel can ship before
  the `fidgets` category lands with Pop It.

## [alpha-v9.0.1] - 2026-08-31

### Added

- **Engagement signals as evidence.** A seed record in `research/datasets/` can now carry
  `signals[]`: what was observed, on what date, how strongly it argues the need is real, and a link.
  Until now the only home for an X probe that landed was the `demand` number, and a hand-raised
  `demand` is indistinguishable from a researched one a month later. `npm run research:signal --
  --tool <slug> --kind x-probe --strength 60 --observation "..."` records one, refusing anything the
  dataset validator would reject and inserting it without reformatting the rest of the file.
  Signals raise `confidence` and never `finalScore`: a post doing well is not search volume, and
  folding the two together would let one probe reorder the roadmap. `next-build.md` reports them
  under their own **Observed evidence** heading so nobody mistakes them for traffic.
- **Craft debt** (`npm run research:craft`, `research/reports/craft-debt.json`). Joins the `craft`
  declarations in the registry against the `userFailures` evidence in the datasets and reports where
  the two disagree. Seven shipped tools turn out to have a task-level failure recorded and no
  thoughtful touch built, which means their craft was specified when the seed record was written and
  then never picked up: `csv-diff`, `csv-cleaner`, `csv-to-tsv`, `timezone-converter`,
  `cron-expression-parser`, `electron-configuration-calculator` and `chemical-bond-calculator`.
  Asked what to polish rather than what to build, that list is the answer.
- **A craft-risk flag on recommendations.** A buildable opportunity with no recorded task-level
  failure would reach the end of `add-tool` with nothing honest to declare, so the roadmap now says
  `CRAFT RISK` in its reasons. It is a flag and not a score penalty: ranking a tool down for
  evidence we have not written up yet would measure our note-taking rather than the tool.
- **Report freshness.** Every report now carries a fingerprint of the datasets and catalog it was
  generated from, and `npm run research:status` prints FRESH or STALE. The committed reports were
  stale when this was added: they had been generated before the Music & Audio category and
  `equalizer-settings-generator` shipped, so the recommendation had been computed against a catalog
  two tools out of date with nothing on the page saying so. The `next-tool` skill now checks this
  before reading anything.

### Changed

- `npm run verify` and the PR workflow both gained a **research evidence** step
  (`npm run research:validate`). The RIE's own datasets and report relationships were previously
  checked by nothing automatic - a malformed seed record surfaced only when somebody happened to run
  the engine. Integrity only: a stale report bundle does not fail the build, because staleness
  misleads exactly one reader and the `next-tool` skill catches it there.
- The report bundle schema version moved to 3, and the reports were regenerated against the current
  catalog.

## [alpha-v9.0] - 2026-08-30

### Added

- **Music & Audio**, a new category at `/category/music-audio/`, and the **Audio Engine** that
  powers it. An equalizer is a definition in that engine (its bands, its presets and its gain
  limits) resolved by `processorId`, so a second EQ layout later is a registry entry and a config
  rather than a second widget. The engine owns the curve maths, the headroom heuristic, the per-band
  explanations, the share encoding and the share-card renderer, all pure and unit tested.
- **Music Equalizer Settings**, at `/tool/music/equalizer-settings-generator/`. Ten starting points
  (More Bass, Clear Vocals, Less Harsh, Late Night and the rest) load onto seven bands from 60 Hz to
  15 kHz, which then drag, or move by arrow key, between -12 and +12 dB. One line under the result
  says what the band you just moved tends to change, so the frequencies are learned by moving them
  rather than by reading a chart first. The settings copy as text, travel in a readable link
  (`?eq=6_3_-1_0_0_0_1`), and export as a 1200x675 share card drawn from the same state, which is a
  picture of the seven values rather than a screenshot of the page. The tool says plainly that it
  cannot reach into Spotify, a phone or a pair of headphones, and a drawer explains how to enter the
  values where they do apply.
- **The preamp guardrail**, the tool's thoughtful touch. A curve built out of boosts pushes a player
  past full scale, and the crackle that follows gets blamed on the headphones; the control that
  fixes it is a preamp cut of the same size, sitting on another screen where nothing labels it as
  the fix. The line names the peak boost and the matching cut, and offers to scale the boosts down
  while keeping the balance between bands. Silent below +3 dB.
- **A guide**, "How to Set an Equalizer: What Each Frequency Does", and nine FAQs covering the
  questions people actually arrive with: the best EQ settings for bass, which frequency makes vocals
  clearer, whether EQ can cause distortion, and why the same settings sound different on different
  headphones.

### Changed

- **A tool whose category has no siblings is no longer a dead end.** Related tools are derived from
  engine, pattern, family and category, so the first tool in a new category derived nothing at all
  and its page linked to no other tool, which `platform-health` rightly fails the build over. The
  derivation now falls back to the config's own `relatedTools` when, and only when, all four tiers
  come back empty. Anywhere the derivation finds something it still wins.

## [alpha-v8.2.1] - 2026-08-30

### Added

- **A platform page**, at `/platform/`. Every tool page has signed itself "Powered by ToyTools"
  since the Zone B rebuild, and that line pointed at the homepage, which reads as a catalog: a
  visitor following it learned that the site has a lot of tools, not that there is one thing
  underneath them. The new page is the other half of that sentence. It names the four layers
  (engines, the shared runtime, the derived knowledge graph, the build gates), lists the guarantees
  every tool inherits from the platform rather than promises individually, and prints the engine
  manifest itself. Every number and every row on it is derived from the same registries the build
  validates against, so it cannot claim a platform the code has stopped having. Reachable from the
  footer, from `/about/`, and from the signature on all 138 tool pages.

### Changed

- **The homepage now says what holds the catalog together.** A new section under the categories,
  "These are not 138 separate tools", makes the four claims that distinguish a platform from a
  folder: shared engines, one runtime loaded once, no server to send anything to, and byte budgets
  the build enforces. The intro line above it went from "a toolbox you do not have to think about"
  to "one platform, 138 doors into it", and the meta description and `WebSite` schema lead with the
  platform rather than the pile.
- **`/about/` gained a section on the platform**, "It is a platform, not a folder", covering why a
  fix to an engine lands for every tool on it at once and what a tool actually contributes. The
  lede and the "how it works" section were reworded to match.
- **Category pages name the engines their tools run on**, beside the tool count. This is the one
  page where a dozen tools are seen side by side, so it is where "these share their machinery" is
  worth saying; the engine names are derived from the tools listed, and the line links to
  `/platform/`.
- **The "Powered by ToyTools" signature links to `/platform/`** instead of the homepage.

## [alpha-v8.2] - 2026-08-29

### Added

- **Electron Configuration Calculator**, at `/tool/chemistry/electron-configuration-calculator/`.
  Build any element or ion one electron at a time and watch the electrons land in Madelung order, so
  4s is visibly occupied before 3d rather than that ordering being a line to memorise. Three things
  the incumbents get wrong or skip: the twenty ground states that break the aufbau order are stored
  as the electron transfer that produces them (chromium moves one from 4s to 3d for a half-filled
  d5), ions are supported and lose electrons from the outermost shell first so Fe2+ comes out
  [Ar] 3d6 rather than [Ar] 4s2 3d4, and the valence shell is highlighted on both the shell picture
  and the orbital bars instead of being left buried in a string.
- **Chemical Bond Calculator**, at `/tool/chemistry/chemical-bond-calculator/`. Pick two elements
  and watch the shared pair slide toward the greedier atom. The point of the tool is that bond
  character is a continuum: Pauling's relation is plotted as the smooth curve it is, with the
  familiar 0.4 and 1.7 cutoffs drawn as thin marks on it rather than as walls between three boxes.
  A bond within 0.15 of a boundary is flagged as a boundary case, and a nonmetal pair past the 1.7
  threshold is called out by name, because hydrogen fluoride sits at 1.78 and is a molecular gas
  rather than the ionic compound the cutoff claims.
- **A shared periodic table** at `src/lib/simulation/data/elements.ts`, carrying symbol, name and
  Pauling electronegativity for all 118 elements. Electronegativity is `null` where the scale
  defines no value, which the bond tool reports as no difference rather than defaulting to zero and
  calling every bond to helium wildly ionic.

### Changed

- Both new tools were picked by the Research Intelligence Engine rather than by hand. Three
  candidate records were added to `research/datasets/chemistry.json` and the engine ranked electron
  configuration at 79.6 (third in the whole catalogue) and chemical bond at 77.6, with molecular
  geometry outside the top ten.

## [alpha-v8.1] - 2026-08-29

### Added

- **An engine shape gate**, `npm run check:engines`, holding two ratchets: the number of engines
  with no cross-engine relationship at all, and the number declaring no shared widget. Engine to
  engine relationships have been derived and drawn on `/architecture/` since that page was built,
  but a picture is not a check, so an engine could drift into isolation with every gate green. The
  gate runs the same derivation and prints it as a table you can diff; `-- --report` adds the full
  inventory, per-category fan-out, widget reuse and the coupling list. It reads the registries
  rather than `dist/`, so it runs before the build in `npm run verify` and in PR CI.

### Fixed

- **The three chemistry simulators now link outside their own subject.** Related tools are derived
  from shared concepts, quantities and family, and each chemistry simulator is the only member of
  its family, so the set derived no link beyond itself: `chemistry-lab` shipped as an isolated
  engine on the architecture map. The reaction rate simulator now points at the ideal gas law
  simulator (a gas-phase rate starts from how often molecules collide) and at the nuclear reactor
  simulator (radioactive decay is first order kinetics); the Newman projection points at simple
  harmonic motion, which is what the thermal wobble in a conformer well actually is; crystal field
  splitting points at wave speed, since turning a splitting into a colour is the wavelength and
  frequency relation.
- **An authored `relationships` overlay on a simulation manifest now merges on top of the derived
  edges instead of replacing them.** The type is named an overlay and documented as "non-derivable
  workflow edges", but `resolveRelations` returned it wholesale, so authoring a single link would
  have silently dropped every derived sibling edge. No manifest set the field while that was true,
  so the branch had never run.

## [alpha-v8.0] - 2026-08-29

### Added

- **A Chemistry category**, at `/category/chemistry/`, with three simulators covering one branch of
  a first chemistry course each. Chemistry is the third domain plugin on the simulation platform
  after physics and applied math, so all three tools run the same canvas engine, the same live
  measurement cards, formula panel and graph, and the same offline behaviour.
- **Newman Projection Calculator** (organic), at `/tool/chemistry/newman-projection-calculator/`.
  Drag across the molecule to rotate the back carbon and the strain energy curve fills in
  underneath: torsional strain and steric strain reported separately, plus live anti and gauche
  populations from the Boltzmann factors. One slider slides the molecule from ethane to butane to
  bulkier groups, and the fits are exact at both named ends: ethane gets a 12 kJ/mol barrier with no
  steric term, butane gets 19 syn, 16 eclipsed, 3.8 gauche and 0 anti. The molecule librates around
  the set angle at an amplitude taken from equipartition, so raising the temperature visibly loosens
  the bond.
- **Crystal Field Splitting Calculator** (inorganic), at
  `/tool/chemistry/crystal-field-splitting-calculator/`. The spin state is decided rather than
  asserted: both the high-spin and the low-spin configuration are built and costed on every frame,
  and the cheaper one is drawn. That reproduces the delta versus P rule for d4 through d7 and
  correctly reports d1 to d3 and d8 to d10 as having no choice at all, with no per-count special
  case. Live CFSE, unpaired electrons, spin-only magnetic moment, the absorption wavelength and the
  complementary colour the complex actually looks. Tap the complex to switch between octahedral and
  tetrahedral, which applies both the four ninths splitting and the inverted orbital sets.
- **Reaction Rate Calculator** (physical), at `/tool/chemistry/reaction-rate-calculator/`. Set an
  activation energy and a temperature and the reaction runs at the rate the Arrhenius equation
  gives, integrated in closed form for zero, first and second order. A rate constant spans about
  forty orders of magnitude across the sliders, so k and the half-life are reported as base-10
  logarithms and a time lapse slider multiplies the chemical clock by a power of ten, which makes a
  reaction with a half-life of a century watchable without pretending it is fast. The graph plots
  concentration against time in half-lives, where the three orders have universal shapes.
- Guides at `/guide/chemistry/how-newman-projections-work/`,
  `/guide/chemistry/how-crystal-field-splitting-works/` and
  `/guide/chemistry/how-reaction-rates-work/`, plus eight FAQs on each tool.

### Changed

- **The search page carries less duplicated vocabulary.** Every tool card shipped a hidden
  attribute holding its tags, keywords and family, which repeat each other and often repeat the tool
  name printed on the card. The attribute is now built against the card's own text and skips any
  phrase already present, which took about 10 KB off the page. Every dropped phrase is still a
  substring of what remains, so no search result changes.

## [alpha-v7.24] - 2026-08-24

### Fixed

- **JSON Formatter, JSON Minifier and every other two-pane text tool now scroll inside the box
  instead of stretching the page.** A pane holding a textarea or an output had no height ceiling, so
  it grew to match whatever it held: a few hundred lines of formatted JSON made the two panes on
  `/tool/developer-utilities/json-formatter/` over 7,000px tall, which pushed Copy, the validity
  line and the whole Paste / Clear / Download row thousands of pixels below the fold. Both panes are
  now capped against the viewport and their contents scroll in place, so the result and its controls
  stay on one screen. The cap reaches the CSV, converter, encoding and text tools built on the same
  panel.
- **The JSON Tree Viewer's two boxes are full height again on desktop.** They were collapsing to
  their own content rather than standing at the viewport-derived height the widget asks for: the
  empty state rendered a 70px input sliver that clipped its placeholder mid-line, and the tree ran
  off the bottom of the page instead of scrolling inside its box. The layout's equal-height mode was
  giving each pane a flex basis, which outranks the height. Both boxes now hold at roughly a screen
  minus the page chrome, floor 440px, and scroll internally.

## [alpha-v7.23] - 2026-08-23

### Added

- **Nuclear Reactor Calculator**, a new physics simulator at `/tool/physics/nuclear-reactor-calculator/`.
  Drag a control rod and watch a one-group point-kinetics chain reaction respond live: reactivity in
  dollars, the prompt-critical threshold at 1 $, a temperature feedback coefficient that can stabilize
  or destabilize the core, and an automatic trip (scram) that fires if power or temperature crosses a
  safety limit. Each substep is solved exactly via the kinetics matrix's two real eigenvalues rather
  than integrated numerically, so a hard prompt-critical excursion never destabilizes the simulation
  itself.
- The reactor's formula panel is a **rod-worth calculator**: type a rod position or a rod worth and
  it solves `ρrod = (x / 100 − 0.5) × 2 × W`, with the scene following the number you typed. It
  answers the question the slider cannot, which is where to put the rod to buy a given reactivity.
- A tripped reactor **restarts from the canvas**. Tapping it clears the trip and returns the core to
  rated power with every slider untouched, so retrying a scenario no longer costs the setup that
  produced it; Reset remains the way back to defaults. The canvas also gained a dashed **critical
  line** marking where rod reactivity crosses zero, and a labelled trip mark on the temperature
  gauge, so the rod's height and the core's heat both read against something.
- A scram now inserts a full **5 $ shutdown margin** rather than merely driving the operating rod to
  0%. Modelling it the shallow way left net reactivity at feedback minus rod worth, so the weakest
  rod (0.3 $) against the strongest positive coefficient (+0.8 $ at the trip temperature) stayed
  supercritical *after* the trip and climbed without limit.

## [alpha-v7.22.2] - 2026-08-23

### Added

- **Every engine now owes the test suite a contract, and the suite notices when one does not have
  one.** `contract.test.ts` covered 8 of the 18 engines; wellness and generation had reached 11 and
  9 tools respectively without a single cross-tool assertion between them. All four remaining
  dispatching engines (wellness, generation, csv, tracker) now have one, math-lab shares the
  simulation contract that previously ran for physics alone, and a meta-test fails the build when a
  newly registered engine is neither contract-tested nor explicitly recorded as bespoke. The
  generation contract drives each generator from its own declared field defaults and holds it to its
  `autoGenerate` flag, which is what caught that qr-code is the one generator that legitimately
  cannot produce output without user content.
- **A search corpus test that pins real queries to real tools.** The existing ranking tests score
  synthetic entries, so they prove the tiers behave without proving that typing "yml to json" finds
  the right converter. The new test asserts the documented near-miss cases against the live catalog,
  including that every tool stays findable by the name shown on its own page, and that a query for a
  tool the catalog does not have returns nothing rather than the closest loose match.
- **An incomplete tool directory fails in seconds instead of taking the whole build down.** A
  directory with a `config.ts` and no `Widget.astro` passed every validator, because the check that
  reads each widget treats a missing file as "no globals used". The failure surfaced instead
  midway through `astro build`, and since a static Astro build has no per-page error boundary, one
  incomplete directory failed the entire catalog and blocked every other tool's deploy.
  `validate-registry` now catches it before Astro starts and names the tool.
- **A version and changelog gate.** Shipping a change without bumping the version has been a hard
  rule with nothing enforcing it. `npm run check:version` fails when a diff touches shipped code and
  leaves `version.ts` alone, or when the version it declares has no CHANGELOG entry. It reads the
  working tree as well as committed history, so `verify` catches the omission before the commit
  rather than after the PR goes red, and it runs in both `scripts/verify.sh` and the PR workflow.

### Changed

- **Related-tools ranking stopped re-scanning itself.** Each tier of the four-tier cascade excluded
  the tiers above it with `Array.includes` inside a filter over the whole catalog, which is a linear
  scan inside a linear scan, three times over by the last tier. On a catalog where one engine holds a
  large share of the tools, one pass measured 3.7s at 5,000 tools and the build makes four of them.
  Tier membership is a Set now. Order, tier boundaries and the cross-family floor are untouched.
- **An engine declares its runtime globals on the same line that declares the engine.** The list of
  what each engine attaches to `window.ToyTools` lived in `runtime/loaders.ts`, one file away from
  the engine manifest that already described the same engines. It moved to `engines.ts`. It is
  deliberately not re-exported from `loaders.ts`: that file is browser code, and reaching the
  registry from it would pull every tool config into the runtime chunk.
- **The scaffold stopped emitting a placeholder for three engines that already have a widget.**
  `datetime`, `math` and `csv` each have a shared widget on disk, but were missing from the
  scaffold's map, so a new tool on any of them got `<p>TODO</p>` and a note to copy a sibling by
  hand. The comment beside that map already listed only the four genuinely bespoke engines, so this
  was an oversight rather than a decision.
- **The search index budget note records what has actually been tried.** It cited a measurement from
  114 tools; the index is now 9.6K of its 12K ceiling at 132, which is roughly 35 tools of headroom.
  The note carries today's number, the three payload experiments now spent (including two that made
  it worse), and what the structural answer is when it does trip.

## [alpha-v7.22.1] - 2026-08-22

### Changed

- **The homepage says what a toolbox means, instead of only naming one.** "The internet's little
  toolbox" was a claim that stopped there and left the reader to supply the rest. It now finishes
  the thought: open it, take out the one thing that does the job, close the tab. A short paragraph
  under the search says the same thing in plain terms, and it sits below the search rather than
  above it so the box most visitors came for stays where their thumb already is.
- **The hero stopped saying one thing twice.** The stats line read "Everything runs in your
  browser" directly beneath an h1 ending "In your browser." That slot now carries the offline
  claim.
- **The wrench moved to the README.** The gold dot is this site's mark, and an emoji sitting beside
  it in the hero competes with the thing it exists to reinforce. It still opens the README, where
  there is no mark for it to fight.

### Fixed

- **"Works offline" would have overstated what the site does.** The service worker precaches only
  the homepage and the offline page, then caches pages as they are visited, so a first-time visitor
  with no network gets the offline page and not the catalog. The line now reads "Works offline once
  opened", which is what `/offline/` has said all along.

## [alpha-v7.22] - 2026-08-22

### Added

- **Nine new tools**, at these URLs:
  - `/tool/generate/dice-roller/` rolls any pool by standard notation (`d20`, `4d6+2`) and says how
    often a roll like that one turns up.
  - `/tool/generate/coin-flipper/` flips once or five hundred times, and answers the "this is
    rigged" complaint with the share of runs that come out at least that lopsided.
  - `/tool/generate/random-name-picker/` draws names from a pasted list without repeats, and warns
    when a duplicated entry is quietly giving somebody two tickets.
  - `/tool/generate/random-choice-picker/` picks a winner or shuffles the lot into an order, and
    catches the one line that is really five options separated by commas.
  - `/tool/number/roman-numeral-converter/` converts both ways from I to MMMCMXCIX, reads the
    additive spellings off clock faces and monuments, then offers the modern one.
  - `/tool/number/number-to-words/` spells numbers out and reads words back, and cleans the currency
    symbol and thousands separators off an amount pasted from a spreadsheet.
  - `/tool/number/binary-converter/` converts numbers between decimal and base two, exactly past
    2^53, with hex, octal and the bit count alongside.
  - `/tool/text/text-repeater/` repeats text with a separator you choose, and refuses to build the
    multi-megabyte string an extra zero in the count would produce.
  - `/tool/text/character-map/` is a searchable grid of 362 special characters that also hands you
    the HTML entity, CSS escape and JavaScript escape for whichever one you tap.
- Each of the nine has a guide and an FAQ, and each ships one declared thoughtful touch. Craft
  coverage moved from 60.5% to 63.5%.
- **A "Chance & Picking" section on the generators page**, where the four new randomisers live.

### Changed

- **The homepage says what the site is meant to feel like.** The line under the heading is now "The
  internet's little toolbox 🔧", and the about page opens on what that implies: you take out the one
  thing that does the job and put it back, and nothing in a toolbox asks who you are first.
- **The same line now reaches everyone who asks what this site is**, in the four places each
  audience actually looks: the homepage meta description and its WebSite schema (search results),
  `llms.txt` (AI agents), the README (contributors), and the hero (visitors). It is deliberately
  absent from the footer, because repeating it there would put the same sentence twice on the one
  page that already opens with it.
- **Searching for "slug generator" now finds Slugify Text.** The tool has existed all along under a
  name nobody types. Aliases were added for the new tools at the same time.
- **Roman numerals, English words and base two are read in their own vocabulary.** The converter
  header on those three pages says "To Roman" and "To number" rather than "Encode" and "Decode",
  which is what the encoding engine had hardcoded since it shipped.

### Fixed

- **The `/search/` page was the heaviest HTML document on the site**, and adding nine tools pushed
  it over its budget. Every card carried a `data-search` attribute holding a second lowercase copy
  of that tool's name, description and category, none of which was displayed. The attribute now
  holds only the tags, keywords and family, which are the terms that never appear on screen, and
  the filter reads the card's own text for the rest. Matching is unchanged.
- **"hexadecimal" was ranking the new binary converter above the hex encoder.** The alias belongs to
  the tool named after it.

## [alpha-v7.21] - 2026-08-21

### Changed

- **Category pages stopped drawing a line between every tool.** On the text page that was a rule
  under each of thirty entries across four groups, which made a simple list look like a table.
  The lines under the page header, under each heading in the directory, and above the guides list
  are gone too. Space separates them now, as it does everywhere else on the site.
- **Every category page now says what its tools have in common.** Underneath the list there is a
  short piece about the group: what the tools are for, which ones get confused with each other, and
  where the edges are. Margin against markup on the number page, why the counters disagree on the
  text page, why a BMI is a starting point and not a measurement on the health page. It sits below
  the tools so anyone who came for a tool reaches it first.

### Fixed

- **Category pages were invisible to search engines as listings.** They already asked to be indexed
  and were already in the sitemap, but they carried no structured data at all, so nothing said the
  page was a list or what was on it. They now describe themselves as a collection, name every tool
  in it, and carry the same breadcrumb data the tool and guide pages have had all along.
- **An em-dash was rendering on nine category pages**, in the line describing grouped tools. The
  site's writing rule is that authored content has none.

## [alpha-v7.20] - 2026-08-21

### Added

- **Invisible Character Detector** at `/tool/text/invisible-character-detector/`, with a guide at
  `/guide/text/find-invisible-characters/`. When two strings look identical and an exact-match
  comparison says they differ, this names the character responsible, says where it sits and what it
  breaks, and hands back the text without it. It reports zero-width spaces and the byte order mark,
  spaces that are not U+0020, curly quotes, bidi controls and lookalike letters from other scripts.
  Plain ASCII, ordinary spaces, tabs and newlines are never reported, because a check that fires on
  every string is one people learn to dismiss.
- **Its craft: a warning when the text mixes scripts.** A Cyrillic letter that renders as its ASCII
  twin passes every visual review, which is how lookalike domains and disguised commits get
  approved. Pointing at the character is not enough when it is wearing another letter's face, so the
  tool says the text mixes scripts and that this is a technique rather than a typo. It stays silent
  for text that is simply not Latin, since flagging Russian for being Russian would be both wrong
  and useless.
- **`text-inspect`**, a pattern for tools that sit on the text-processor engine to report on input
  rather than transform it. Shipping this tool closes the `asymmetry:text-processor` silence that
  recommended it: nine tools produced transformed text and none could check any of it.

## [alpha-v7.19] - 2026-08-21

### Added

- **Encoding Detector** at `/tool/developer-utilities/encoding-detector/`, with a guide at
  `/guide/developer-utilities/identify-string-encoding/`. Paste a string and it says what encoding
  it is, what each possible reading decodes to, and when it is not encoded at all. It identifies
  Base64, Base64URL, hex, URL-encoding, HTML entities, binary and punycode by decoding each
  candidate and checking the result is readable, rather than by matching alphabets, because every
  English word matches the Base64 alphabet and "decade" is valid hex. It refuses to guess at ROT13,
  which no structural test can distinguish from ordinary prose.
- **Its craft: a decode that is still encoded says so.** A value that travelled through a URL is
  routinely Base64 wrapped in percent-encoding, and one decode returns something that looks exactly
  like corrupt data. The tool names the next layer and offers one tap to peel it, so the answer is
  three taps rather than three tabs.
- **`encode-detect`**, a pattern for tools that sit on an encoding engine to answer which codec
  applies rather than to apply one. It is the first pattern the research engine counts as verifying,
  which closes the `asymmetry:encoding` silence that recommended this tool: the catalog had eight
  tools producing encoded text and none that could check any of it.

### Changed

- **The processorId rule now asks per pattern, not per engine.** Every tool on a registry-backed
  engine had to name a processor, which is right for the thin wrappers that dispatch through one and
  impossible for a detector that has no codec to name until it has worked out which codec applies.
  Patterns that do not dispatch are declared in `src/data/engines.ts`; the rule keeps its full force
  everywhere else, and an unknown or duplicate id is still an error for every tool.

## [alpha-v7.18] - 2026-08-21

### Added

- **The research engine now scores whether we could rank for a tool at all**, not just whether the
  tool is worth building. Its old top three recommendations were a pregnancy due-date calculator, an
  ovulation calculator and a blood-pressure tracker, ranked above everything else on search demand
  and build cost. Those are the query classes where Google weights site-level trust hardest, and
  nothing on this site carries a citation or a named author, so a better calculator was never going
  to enter those results. Seed records now state `authorityRequired` alongside `demand` and
  `competition`, and the top recommendation moved to tools a correct implementation can actually win.
- **Five latent-demand proposals**, for needs with no search query behind them: an encoding detector,
  an invisible-character detector, a UUID inspector, a hash identifier and a date-format detector.
  Each is anchored to a structural silence the engine derives from the catalog itself, and each
  records the mid-task failures its users hit, so the craft decision has evidence behind it rather
  than being invented at scaffold time.

### Fixed

- **The research engine no longer reports two holes the catalog had already filled.** It read
  producer/verifier intent from a regex over pattern names, so it missed `color-contrast-checker`
  (it verifies, but its pattern name says nothing about checking) and could not see `csv-diff` at
  all, because tool-group members must share one pattern and `csv-to-tsv` has the same one. Roles are
  now declared against the registry, by family where a shared pattern cannot tell siblings apart, and
  the derived silences dropped from twelve to ten with both false positives gone.

## [alpha-v7.17.2] - 2026-08-21

### Changed

- **About, Privacy, Changelog and Settings now match the tools.** They were the last pages drawing
  a rule above every heading, and Settings drew one under every row of saved data. Space separates
  the sections instead, as it does everywhere else on the site.
- **The changelog opens with its releases listed.** Twelve releases of prose is a long page to
  scroll for one version, so every release is now a tap away from the top. Nothing is hidden or
  collapsed: the entries stay open and stay findable with a browser search.

### Fixed

- **Bulleted lists have bullets again** on About, Privacy and the changelog. The site strips list
  markers by default and these pages never asked for them back, so their lists were indented
  against nothing while the guides, which do ask, looked right.
- **Body text on five pages was using a hardcoded line height** rather than the one in the design
  tokens, because the token name was misspelled and the fallback quietly took over.

## [alpha-v7.17.1] - 2026-08-21

### Fixed

- **The last four separator lines, in places that only appear when you use the tool.** The JWT
  reader put a rule between every claim, the cron converter and the shell quoter each drew one
  above a note, and the simulators drew one above the worked formula. All four render only once
  there is something to show, which is why sweeping the pages in their default state missed them.
- **The password strength meter and the QR code stopped using colours invented on the spot.** The
  two middle steps of the meter and the QR's white backing are real palette entries now, the QR
  because a scanner needs true white in either theme.

### Changed

- **The no-lines rule is now checked by the build rather than trusted.** Adding a separator rule to
  any tool fails `npm run verify` with an explanation, so this cannot quietly come back. The same
  check now also reads the shared widgets that several tools are built from, which is where the
  boxes fixed in the last two releases had been hiding from it.

## [alpha-v7.17] - 2026-08-20

### Changed

- **The last twenty tools lost their boxes.** The previous release took the frames off everything
  built from the shared panels, which was most of the catalog but not the tools that draw their own.
  Counting what every one of the 121 tools actually paints on screen found twenty still framing
  their own sections: the JWT reader alone drew eight. Those are gone, and so are the rules that
  ran between sections on the counters, between the rows of a to-do list, and across the middle of
  a text comparison. Every tool page now draws only the edges that mark something you can operate:
  a button, a field, a colour swatch. The three exceptions kept on purpose are the line under a
  worked formula, the accent stripe on an explanation callout, and the aspect-ratio preview, whose
  border is the thing being previewed.

### Fixed

- **Four pages had no top or bottom padding at all**, and four tool sections had no space above
  them. All of them asked for a spacing step that was never defined, and CSS discards a whole
  declaration when one value in it is unknown, so About, Privacy, Changelog and Settings opened
  flush against the header. The step is defined now and those pages space out as they were written
  to. This is the same class of bug as the square-cornered trackers in the previous release.

## [alpha-v7.16] - 2026-08-20

### Changed

- **Every tool page lost the boxes it drew round its own contents.** A tool was built from framed
  panels, each with a rule under its label and an already-filled input sitting inside the frame, so
  the same page drew a box, a line and then another box to say one thing. The frames and the rules
  are gone across all 121 tools. The field keeps its fill, which is the one edge that was doing
  real work: it is what tells you where to type. Panels, ledger rows, grid cells and output rows
  are separated by space now, and a container that still needs to read as its own surface is filled
  rather than outlined.
- **Lines that mean something stayed.** An edge round a button, input, select, tab or stepper is
  what says "operate me", so those are untouched, as are the colour swatches (a near-white colour
  has no other edge and would vanish), the sticky action bar on phones, and the single rule that
  opens the reading section at the bottom of every tool page.
- **Fixed content running off the side of a phone.** Three tools pushed content past the screen
  edge at 360px, the narrowest common phone, and none of it showed on a desktop: a converter's
  panel, the weight tracker's stats, and the drawer headings on the systemd timer tool, whose topic
  name is a whole sentence. All three were the same root cause in different clothes, a panel
  refusing to narrow below its contents, so the fix is in the shared layout rather than in each
  tool. Colour and unit values that were being sliced mid-value now wrap instead.
- **The mode switcher no longer looks broken.** Tools that belong to a set carry a row of mode
  pills, and on 61 of them the row was wider than the screen with its scrollbar hidden, so the pill
  at the edge was chopped in half with nothing to say it could be scrolled. The row now fades out
  at its trailing edge. Wrapping it instead would have pushed the answer below the first screen on
  the calculators, which is a worse trade.
- **The three tracker tools lost their outlines too**, which the pass above had missed, and got
  their rounded corners back: they were asking for a corner size that does not exist in the design
  tokens, so the browser was quietly ignoring it and squaring them off.
- **Content lines up with the label that names it.** The panels carried insets that existed to hold
  their contents off a frame's edge. With the frames gone those only pushed content away from its
  own heading, so a result sat 26px to the right of the word RESULT. Labels and content now share
  one left edge with everything else on the page.

## [alpha-v7.15] - 2026-08-19

### Changed

- **The fourteen simulators lost the furniture around the physics.** Every simulation page carried
  six panels each wearing a header bar with four move arrows, so a page whose job is to show a
  pendulum swinging opened with 24 buttons for rearranging the panels around it. The arrows are
  gone, along with the saved panel order. Nothing about the pendulum, the sliders, the live
  numbers, the graph or the formula changed; there is simply less to look past to reach them.
- **The simulator reads as a set of groups rather than a wall.** With the panel borders gone, the
  space around a group was the only thing left saying where it ended, and there was not enough of
  it: the gap between two panels was exactly the gap a panel put between its own label and its
  content, so every gap on the page was the same 12px. Panels are now four times further apart than
  the things inside them.
- **Panel labels read as labels.** "Controls", "Graph", "Live measurements" and the rest take the
  small caps treatment the guides and the knowledge sections already use, so the eye skips them and
  lands on the content instead of reading them as another line of text. The simulator's own title
  stays the one full heading on the page, and the real-world examples drawer now matches the four
  drawers below it rather than looking like a different kind of thing. Buttons also gained a
  pressed state, which a phone needs because it never shows a hover.
- **The simulation lines up with its own controls.** The scene was capped in width so a tall
  scene could not push the dashboard off the first screen, but it was also centred, so it floated
  inside its column with Play under empty space to its left and the speed buttons sticking out past
  its right edge. The scene, the playback row and the graph strip below it now share one left edge
  and one right edge. The cap is worked out when the page is built rather than after the simulation
  code loads, so the scene also stops jumping from a full-width sliver to its real size on load.
- **Fixed three smaller alignment faults.** The two centred formula lines sat on axes 14px apart,
  because the global reading-width cap for paragraphs happened to catch the lower one and not the
  larger one above it. On a phone, formula terms were laid out in two columns too narrow for them,
  wrapping labels and values mid-term; each term now gets its own row. And the number boxes in the
  formula were pushed sideways by whatever width their unit happened to be, so "1 m" and
  "9.81 m/s2" stacked their boxes 20px apart; the unit column is now a fixed width.
- **The simulator answers before it asks.** The live readings now sit between the scene and the
  sliders rather than below them, which is the answer-first order every other tool follows, and the
  reading the tool is named for (period, wave speed, current, range) is set larger than the three
  supporting it. Four numbers at one size gave the page nothing to land on.
- **Less to look at while the simulation runs.** The min and max captions under every slider are
  gone: the slider shows where you are in its travel, and the presets name the interesting values
  (Earth, Moon, Jupiter) better than "1.6 to 25" did. The sentence telling you to type into the
  formula is gone, because the boxes look like boxes. The speed control lost its "Speed" caption
  and reads as quiet text rather than four more buttons beside Play, with the same tap targets.
- **Real-world examples moved into a drawer**, matching the four the page already carries below the
  tool. It is background reading rather than part of running the simulation, and it was the longest
  thing on the page. Closed drawers are still read by crawlers, so nothing left the HTML. Together
  with the above, a simulator page on a phone is about a fifth shorter.
- **The simulator dashboard reads as one surface instead of nine.** The tiles holding the
  measurements, the formula and the graph never drew an edge of their own, but their contents did:
  each live reading sat in a bordered card, the formula in a bordered box, the graph canvas in a
  bordered rectangle, giving every simulator a page of boxes inside boxes. Those edges are now
  space, and the graph matches the scene canvas it sits beside. The panel labels ("Controls",
  "Graph", "Formula") are quiet captions rather than headings that competed with the simulation
  for attention; they remain headings for screen readers and the page outline. The simulator's own
  title is unchanged and still leads the page.

## [alpha-v7.14.1] - 2026-08-18

### Fixed

- **Every tool page now links to related tools again.** 47 of the 121 tool pages linked to no other
  tool at all, and the typical page linked only to its own tool-group siblings, which are
  near-identical by design. A layout cleanup had removed the related-tools block on the grounds that
  the category page is one click away either way. That is true when you are reading and false when
  a search engine is crawling, so the links are back as five entries in a collapsed drawer in the
  row that already exists: one more chip on screen, nothing pushed down, 0.2KB added to a page with
  3.2KB of room.
- **Related tools stop recommending five near-identical siblings.** Any tool on a large engine used
  to fill its whole list from that engine, so all eighteen text cleanup tools pointed only at each
  other. One slot now goes to the closest tool from a different family, which is how Trim Text
  reaches the word counter and the colour converter reaches the contrast checker. Lists that already
  reached outside their family are untouched.

## [alpha-v7.14] - 2026-08-18

### Added

- **The eighteen text tools can now tell you when you are on the wrong one.** They sit one paste
  apart and look nearly identical from a listing, so it is easy to land on Remove Extra Spaces when
  you wanted Trim Text, get a correct-looking result, and leave with the job half done. Each one now
  says what it deliberately left alone and links to the tool that finishes it: the space remover
  points out the line edges it kept, the trimmer points out the gaps it left inside the lines,
  Remove Blank Lines explains a no-op instead of looking broken, and Slugify warns when a line had
  no ASCII characters and became nothing at all. Remove Duplicate Lines goes further and counts how
  many more lines would go if the text were trimmed or lowercased first.
- **The nine health calculators now say where their estimate is weakest, in your numbers.** Every
  result already carried a caution, which is exactly why nobody read it: the same sentence on every
  answer is boilerplate. These fire only when your input has landed somewhere the formula struggles.
  A marathon predicted from a 5K is flagged as eight times past the range the model holds for. The
  four ideal-weight formulas report how far apart they are at your height rather than pretending to
  one target. A one rep max from a set of twelve says how much the formulas disagree. Your protein
  target is divided by your meal count against the point where a single serving stops helping. And
  a BMI that comes out impossible offers the reading you get if that weight was in pounds.

## [alpha-v7.13] - 2026-08-18

### Added

- **The six everyday calculators now name the arithmetic people get wrong.** Backing tax out of a
  total by subtracting the rate under-reports the price every time, so the tax tool shows what that
  method would have given. The percentage calculator separates a 25% change from a gap of 5
  percentage points, but only when both values are themselves rates. Margin and markup call a price
  below cost what it is: money leaving per unit, not a percentage. The tip calculator reports what
  rounding the total up actually tipped. And the discount calculator can stack a second discount
  onto the discounted price, because "30% off, extra 20% at the till" is 44% off and almost everyone
  adds it to 50%. Each line is silent unless the input exhibits the problem.
- **The three unit converters catch the conversion one step before it fails.** 16:9 at width 1000 is
  562.5 pixels, which ffmpeg rejects for divisibility rather than for the ratio, so the aspect
  calculator names the nearest even pair on the same ratio and one tap applies it. 5dp is three
  quarters of a pixel at ldpi, so the dp converter names the densities that break and the nearest
  value on the 4dp grid. The rem converter points out that em is relative to the parent, not the
  root, and compounds when nested.
- **Text Compare can tell you when a diff is entirely whitespace.** A Windows file against the same
  file from git differed on every line with nothing saying why. It now names the normalization that
  would help and how many changed lines are noise. The toggle normalizes the comparison only; your
  two texts are never rewritten.
- **The colour converter reads an eight-digit hex out loud.** CSS defines it as `#RRGGBBAA`, Android
  writes `#AARRGGBB`, and the same eight characters are two colours that both parse. The tool names
  the other reading and offers the swap.

### Changed

- Keep Screen Awake's status line is now a declared thoughtful touch. Nothing about it changed: it
  has been derived from the live wake-lock sentinel since the tool shipped, so a dropped lock has
  always been reported and retried rather than hidden behind an "Awake" label.
- Text Compare's similarity sentence no longer uses an em-dash, which the writing rules forbid in
  shipped copy.

## [alpha-v7.12] - 2026-08-17

### Added

- **The five hash generators can check a digest against the one you were given.** Paste the expected
  hash, or a whole line of `sha256sum` output, and the tool answers. It reads the shapes people
  actually copy: `sha256sum` output with the filename attached, Docker's `algo:hex` prefix,
  uppercase from Windows `certutil`, whitespace from a terminal. **The case it exists for is the
  wrong algorithm** — a 40-character digest in the SHA-256 box is a SHA-1 digest, and every tool
  that just says "no match" sends somebody re-downloading a file that was never broken.
- **The JSON tools offer the fix instead of naming a character offset.** `JSON.parse` reports
  "Unexpected token } at position 47", and the two commonest causes are not the user's mistake: a
  trailing comma that is legal in JavaScript, and the smart quotes Word, Docs, Notion and Slack
  insert silently. Both are one tap away now, on the five JSON-input tools. It only ever offers a
  repair that actually parses.
- **Every text counter now says one true thing the number does not show.** The sentence counter flags
  abbreviations that inflate its total; the paragraph counter explains why a wall of text counts as
  one; the reading time names the words-per-minute rate it assumed. Silent whenever the input does
  not actually exhibit it.
- **The password generator's exclude-ambiguous option is now the tool's declared guardrail** —
  O against 0 and l against 1 are indistinguishable in most fonts, and a password gets typed by hand
  off a screen or read down a phone.

### Changed

- The JWT decoder's live validity panel and the contrast checker's suggest-a-passing-colour button
  are now declared craft. Both were already built and already silent until needed; only the
  declaration was missing.

## [alpha-v7.10] - 2026-08-17

### Added

- **Every category page now lists its guides.** No category page linked a single guide before this:
  guides were reachable only from their own tool page and from each other, which left 56 of 121 at
  click depth 3 from the homepage. All 121 are now at depth 2. A plain list of links below the tool
  rows, because the tools are what a category page is for.
- **Twenty tools now name the published method they implement**, in one line under the tool. BMI
  cites the WHO classification, BMR and TDEE the Mifflin-St Jeor equation, body fat the US Navy
  circumference method, ideal weight the Devine, Robinson, Miller and Hamwi formulas, heart-rate
  zones the Karvonen method over a Tanaka maximum, one-rep max the Epley, Brzycki and Lombardi
  formulas, running pace the Riegel model, the colour checker the WCAG relative-luminance ratio, and
  the finance tools periodic compounding, CAGR, the Rule of 72 or the annuity formula. Every one is
  what the engine actually runs and what its unit tests pin. Nothing on a tool page previously said
  where its numbers came from, which matters most where we compete with health bodies and banks.
  The physics simulations are deliberately excluded: they already render their equation in a
  dedicated panel, and PV = nRT is not one method among several.
- **Curated workflow links on nineteen tools** that had none, each carrying the reason it exists:
  BMI to ideal weight and body fat, TDEE to BMR and on to macros, cron to systemd timers, unix
  timestamps to time zones, HTML entities to URL encoding and on to JSON escaping.

### Changed

- **Every tool now answers the words people actually type.** Query targeting went from 75.3% to
  **100% (361 of 361 known phrasings)**. `remove-line-breaks` matched 1 of its 7 and never used
  "join lines", "newlines" or "strip" anywhere weighted. The colour checker never said "contrast
  ratio". The ROT13 tool never said "Caesar cipher", which is what it is. The SIP calculator never
  said "mutual fund". `px-to-dp` never said "density independent". BMR now names Harris-Benedict as
  the equation Mifflin-St Jeor replaced, which is true and is what people search for.
- **All fourteen simulations pass their content gate**, up from eleven. The three that failed never
  said what they model: the probability lab now talks about dice, odds and running an experiment;
  the spring simulation names SHM, spring oscillation and Hooke's law; the gas simulation names
  Boyle's law, Charles's law and kinetic theory, and its "pressure comes from the gas weight"
  heading now states the answer rather than only the misconception.
- **Pixel 5 is a pull-request gate.** It ran locally and weekly but not on a PR, and
  `tests/e2e/fold.spec.ts` skips off Pixel 5 entirely, so the fold ratchet never ran on a pull
  request and a phone regression could merge green on a phone-first catalog. Both projects now run
  as parallel CI legs.
- **Tapping a control now looks like tapping a control.** Every interactive class in
  `tool-widget.css` declared a `:hover` state and none declared `:active`, so on a phone, where
  there is no hover, pressing a button, a stepper, a preset chip or a stat row produced no
  acknowledgement at all. All eleven now have a pressed state, honouring `prefers-reduced-motion`.
- The return key on calculator inputs is labelled **Done** (`enterkeyhint`), which puts the keyboard
  away and reveals the result instead of leaving an unlabelled action.

### Fixed

- **Every guide page published a date search engines could not read.** `datePublished` and
  `dateModified` were emitted as `"Jul 2026"` on 102 of the 121 guides, which is not ISO 8601, so
  Google dropped both properties and the `Article` markup was degraded everywhere. One field was
  doing two jobs: `guide.updatedAt` was documented as a display string and fed straight into the
  schema. It is an ISO date now, and the visible "Updated Jun 2026" line is derived from it at render
  time by `formatMonthYear` (`src/lib/dates.ts`).
- **The 19 guides that were already valid were showing a raw `2026-06-07` to readers**, the same bug
  from the other side. All 121 now read "Updated Jun 2026" and all 121 emit a valid date.
  `validate-registry` fails the build on a non-ISO date now, on the guide and the tool alike.
- **Nothing on a tool page said when it was last touched, or who publishes it.** The
  `SoftwareApplication` markup gained `dateModified` (from the tool's own ISO date, which every
  config already carried and nothing used) and a `publisher`. Guides had both; the page that carries
  the head term had neither. No ratings were invented to go with them.
- **Seventeen guides were absent from the knowledge graph entirely.** `RELATED_GUIDE` is derived
  through a helper that excludes self, so a guide was only ever reachable from *sibling* tools, and
  any guide no sibling ranked had no edge at all, `guide:word-counter` among them. A tool now points
  at its own guide via a distinct `HAS_GUIDE` relation, which leaves every rendered list unchanged.
  Orphans 17 to 0; graph edges 1921 to 2080.
- **The query-coverage checker was scoring punctuation rather than coverage.** It stripped
  apostrophes from a visitor's query but not from the page, so a page correctly writing "Hooke's law"
  could never match somebody typing "hookes law", and the apparent remedy was to misspell the prose.
  Both sides are normalized now.
- Six text tools had been **failing the content gate unnoticed**. The gate only runs on tool
  directories a branch touches, and nothing had touched theirs since the gate was written.

### Removed

- **The privacy FAQ that appeared, word for word, on sixteen pages.** "Does the simulator send my
  data anywhere?" and its answer were byte-identical across seven physics simulations, and six more
  carried the same answer lightly reworded so it never showed up as a duplicate. `age-calculator`
  and `date-difference-calculator` shared theirs too. It was always the last question, and every
  page already says the same thing better: the "Private ● Runs entirely in your browser" badge sits
  under the tool with a tooltip that explains it. Near-duplicate content pairs across the catalog
  dropped from 33 to 8, and nothing now sits above 79% similarity.

## [alpha-v7.7] - 2026-08-16

### Added

- **Cron to systemd Timer Converter** at `/tool/datetime/systemd-timer-converter/`. Paste a crontab
  line, get the `OnCalendar=` expression and a ready-to-save `.timer` unit. Crontab shorthands
  (`@daily`, `@weekly`, ...) expand and translate; `@reboot` is answered with `OnBootSec=` rather
  than a parse error, because a syntax error sends people hunting for a typo that is not there.
- **Its craft is a divergence check** (`systemd-divergence`), and it is the reason the tool exists.
  When a crontab line restricts both the day of the month and the day of the week, cron fires when
  either matches and systemd fires only when both do. `0 0 13 * 5` is roughly sixty runs a year under
  cron and one or two as a timer. Both grammars accept the translation, neither reports anything, and
  the job simply stops happening. The tool evaluates both day rules across the next 400 days and
  names the first date they disagree, staying silent when only one day field is restricted and the
  two rules coincide.
- The translation and both semantics live in `src/lib/engines/datetime/systemd.ts` beside the
  existing cron parser it reuses, with 26 unit tests split between what it reports and what it must
  not.
- Two worked examples, one that translates exactly and one that does not.

### Changed

- Craft coverage ratchet raised to 4.6% (5/107).

## [alpha-v7.6] - 2026-08-16

### Added

- **Shell Quote Escalator** at `/tool/developer-utilities/shell-quote-escalator/`, the catalog's
  first system-administration tool. Pick where a command has to travel (ssh, sudo, `bash -c`,
  `docker exec`, or a chain of them) and it quotes the command once per shell in the path.
- **The ladder is the point.** A correctly quoted command is a wall of apostrophes that can only be
  trusted or not, so every intermediate stage is shown: what you type, what each shell hands to the
  next, and what finally executes. A missing level of quoting becomes visible at the stage it
  happens rather than in a stack trace on a real server.
- **Its craft is an orientation line** (`shell-expansion-points`): single quoting protects `$HOME`,
  globs, backticks and `~` rather than expanding them, so they resolve against the far end and not
  your machine, and the quoted output looks identical either way. The line names the tokens it found
  and which shell resolves them, and stays silent for commands that have none.
- An unbalanced quote in the command is reported before anything is quoted, because quoting a broken
  command produces a valid-looking string that fails somewhere else entirely.
- The `text-interactive` engine gained a `shell` runtime surface (`src/lib/shell/quote.ts`), so the
  quoting logic is unit-tested library code rather than widget script.

### Changed

- Craft coverage ratchet raised to 3.7% (4/106): the first tool built craft-first rather than
  retrofitted.
- The `shell-quote-escalator` research record's `query` field was a full sentence rather than a
  phrasing anyone types. Corrected to real search phrasings, which is what the query-coverage corpus
  is built from.

## [alpha-v7.5.3] - 2026-08-15

### Added

- **The Research Intelligence Engine can now be asked what nobody is searching for.**
  `npm run research:latent` writes `research/reports/latent.md`, a second ranking that shares no
  axes with the roadmap. The existing one cannot answer this question at any weighting:
  `searchDemand` is its heaviest single weight and `scoreConfidence` treats demand under 60 as a
  signal that did not fire, so a need with no query behind it is invisible to it by construction,
  and having a query requires already having a name for the thing.
- **Structural silences, derived from the catalog with nothing authored first.** A new engine IO
  graph (`src/lib/research/analyzers/io-graph.ts`) writes down what each engine consumes and emits,
  which makes four kinds of hole fall out of the registry on inspection: an engine that produces
  artifacts and has no tool that checks any of them (`asymmetry`), a format we emit that nothing
  consumes (`dead-end`), a converter handing off to an engine with nothing spanning the join
  (`handoff`), and recorded mid-task failures on a tool the demand ranking left below the bar
  (`unserved-failure`). Run against today's 119 tools it reports 11, the headline being that the
  catalog produces artifacts on eight engines and can check exactly one of them (`json-validator`).
- **An anchor gate, because this analyzer's failure mode is confident and silent.** `namelessness`
  treats the absence of a search term as evidence, and a tool nobody wants is also missing a search
  term. So a proposal matching no derived silence is reported as `unanchored` with a stated reason
  rather than scored, `validate.ts` asserts that on every run, and roughly half of
  `latent-demand.test.ts` asserts silence rather than output.
- **Seed evidence for two Linux and system-administration tools**, the first in that area:
  `systemd-timer-converter` (cron to systemd `OnCalendar`, latent score 69.8) and
  `shell-quote-escalator` (quoting through ssh, sudo and container layers, 87.4). Seed records may
  now carry a `latent` block (`whyUnnamed`, `consequence`, `observedBehaviour`); records without one
  are ordinary demand-driven opportunities and the latent analyzer ignores them entirely.

## [alpha-v7.5.2] - 2026-08-15

### Changed

- **The site icon's field is ink green, so the parent stops looking like one of its children.** Tool
  install icons are coloured by their category accent, and the site mark used `--color-accent`
  directly, which measures 8.2 (CIE76) from the Productivity accent and 11.5 from Money & Finance.
  Anything under about 15 reads as the same colour at icon size, so on a home screen the site icon
  was indistinguishable from the Pomodoro Timer. The field is now 28.7 from its nearest accent: the
  categories stay the coloured things and the parent becomes the dark ground they sit on, which also
  lifts the gold mark from 4.04:1 to 9.03:1.

  `--color-accent` is untouched, so links, focus rings and the rest of the UI stay forest. Only the
  icon moved, because an icon has a different job than a text colour on paper: survive at 16px, on a
  foreign background, beside its own children.

### Fixed

- **The collision that caused this is now measured on every build.** It appeared silently when the
  category palette was retoned (2026-08-09) and nothing compared the two, so a unit test now checks
  the site field against every category accent and fails below a distance of 20. A future retone
  that walks a category back into the parent's colour fails the build instead of shipping.

## [alpha-v7.5.1] - 2026-08-14

### Changed

- **The site icon is a board now, not a dot.** A single gold circle centred on a green field is the
  construction of the flag of Bangladesh, and at the size a favicon is actually seen (a tab strip, a
  search result, a bookmark bar) that is what it read as rather than as a brand. The new mark reads
  at three distances: a gold T at 16px, the T standing among ranks of modules at 48px, and at full
  size those modules resting on two solid rails. The modules are the tools, uniform because they are
  all produced the same way; the rails are the engines underneath them, which is how the site
  actually works (a handful of engines render 119 tools whose widgets are three lines each). So the
  parent icon says what no single tool icon can: these were made by something.

  The letter is drawn as paths, so the SVG favicon renders identically everywhere instead of
  borrowing the viewer's fonts. The green field, the gold, and the gloss are unchanged, so it still
  reads as the parent of the 119 tool install icons, which are untouched. New everywhere the old
  mark appeared: the nav, browser tabs, the iOS home-screen icon, the social preview image, and the
  Organization logo in the homepage structured data.

### Fixed

- **The mark now clears the contrast floor it was quietly under.** Gold on the forest field measured
  2.85:1, below the 3:1 minimum for non-text contrast, which a favicon needs more than anything else
  does: 16px, antialiased, and often rescaled by the browser. The gold is brightened to 4.04:1. The
  field, the palette and every category accent are unchanged. A unit test now holds the floor, so a
  future retheme that dims the mark fails the build instead of shipping an icon that reads as a
  smudge in a tab strip.

- **`favicon.ico` is generated rather than committed by hand.** It was the one icon no script
  produced, so this redesign would have left every browser that prefers an `.ico` showing the old
  mark indefinitely. `npm run icons:generate` now emits it alongside the SVG and the PNGs.

## [alpha-v7.5] - 2026-08-11

### Added

- **Every tool now earns its own reason to exist.** Measured across the catalog: 80 of 105 tools
  were a single self-closing tag with nothing of their own, so the Base64, Hex and URL encoders
  differed by one string in a config file. A tool now declares one **craft**, the single thoughtful
  touch that comes from knowing what that tool's users are actually doing, and
  `npm run check:craft` holds it as a ratio that only rises: adding a tool with nothing of its own
  lowers the fraction and fails the build, so there is no "add it later".

- **Base64 now fixes the input instead of only diagnosing it.** Pasting a data URI
  (`data:text/plain;base64,…`), a base64url token out of a JWT, or a value whose `=` padding was
  stripped in transit used to produce a correct and useless rejection like
  `Unexpected character ":" near position 5`. Each now offers a one-tap fix under the error, and
  applying it decodes what you actually pasted. Offers only appear when the repair demonstrably
  produces readable text, so ordinary typing never triggers one.

- **URL decoding recovers from the three ways it breaks.** A double-encoded value, a form-encoded
  `+` that should be a space, and a stray `%` from ordinary prose ("50% off", which used to fail
  the entire decode) each get the same one-tap fix.

- **A `tool-craft` skill and a `tool-crafter` agent**, so the analysis behind a touch (what the tool
  solves, where its users actually fail, which of five kinds applies) happens before the code rather
  than after. `add-tool` and `tool-builder` now require a craft declaration for every new tool.

### Changed

- **Word Counter reads as one tool again.** Its word goal sat in a filled, bordered card and its
  three word insights in three more bordered tiles, on a page that already had panels. They are now
  inline rows. Its word goal is what the tool is declared on: nobody counts words for the number
  itself, they are writing to a limit.

- **Two clutter ceilings now ratchet downward** alongside the craft coverage floor: the worst single
  widget's count of bordered cards, and hardcoded colours in widget styles. The tools that had
  added something for themselves were also the most box-heavy pages in the catalog, so restraint is
  gated rather than left to taste.

- **Word Counter now says what it is for.** Its description covered neither of the two things
  people actually arrive asking ("how many words", "essay length"), reaching them in body copy
  only, so it scored zero on query targeting. It now names both, which the word goal makes
  accurate rather than promotional, and it gained a short on-page tagline.

- **The URL guide explains when *not* to use it.** A new section compares the browser console,
  `jq`, a language runtime and this tool, including where each one fails: `decodeURIComponent`
  throws on a stray "%", and Python and Java disagree with JavaScript about spaces.

### Fixed

- **Word Counter's "nearly at goal" progress state** used a hardcoded `#d97706` against the rule
  that every colour comes from a token. The palette has no warning colour and the filling bar
  already showed proximity, so the state was removed rather than retinted.

- **Hedging language removed** from the Word Counter guide and FAQ and the URL guide ("typically
  counts as one word" became "counts as one word"). Both tools were below the content quality bar
  before this release and are now above it.

- **The content gate no longer invents a tool.** It derives which tools to check from the changed
  paths under `src/tools/`, and two shared widgets have subdirectories, so touching
  `src/tools/_shared/converter/` gated a nonexistent tool named "converter" and failed the build on
  its missing content. `_shared` is platform code and is now excluded, in both `scripts/verify.sh`
  and the CI workflow.

- **The content gate scored every tool's topic cluster against a file that was not there.** That
  criterion reads `seo-engine/cache/content-graph.json`, which is gitignored, so it existed on any
  machine that had ever generated it and never in a fresh CI checkout. The same tool measured 67
  there and 100 locally, a five point swing in the overall score, which meant a local pass said
  nothing about CI. Both now regenerate the graph before gating, the way the sibling
  `queryTargeting` artifact already did and the way `seo:gate:sim` already chained it.

## [alpha-v7.4.1] - 2026-08-09

### Changed

- **Install now sits beside the favourite star, on every screen.** It used to be a mobile-only
  button below the tool. Chrome and Edge have supported installing web apps on the desktop the whole
  time, so there was no reason to hide it there; "keep this tool" and "install this tool" are the
  same intent, so they now share a place in the tool bar.
- The install sheet knows where it is. On a laptop it points at the install icon in the address bar,
  or Safari's File then Add to Dock, and it says which keys bookmark the page if that is all you
  wanted. On a phone it still gives the Chrome or iOS Share steps.
- The button hides itself in Firefox, which has no way to install a web app at all. A panel
  explaining that your browser cannot do the thing is worse than no button.
- The site icon lost the same gloss the tool icons did. The two were built on separate branches and
  had drifted apart, which is the exact thing "one family" is meant to prevent.
- **The theme switch left the tool bar on phones.** Four controls on a 393px row cost the tool's own
  name too much: it was wrapping onto a third and fourth line on seventeen pages. Names now fit on
  one line on 72 tools instead of 23. Your phone still follows its own dark mode automatically, the
  switch is still there on wider screens, and Settings has the explicit control on every page.

### Note

- There is no way for a website to add a browser bookmark for you. No browser exposes an API for it,
  by design, so a one-click bookmark button is not something any site can build. The favourite star
  is the one-click version of that inside ToyTools, installing is the one-click version on your
  device, and the sheet names the keyboard shortcut for a real browser bookmark.

## [alpha-v7.4] - 2026-08-09

Tool pages stop wearing ToyTools' chrome and start wearing their own.

### Changed

- **A tool page now opens with the tool's name, not the brand.** The site nav, the breadcrumb trail
  and the title block were three stacked rows saying whose site you were on before saying what you
  had come for. They are one sticky bar carrying the tool's icon, its name, the favourite star,
  search and the theme switch. The chrome above a tool fell from a third of a phone's first screen
  to a fifth, and only one tool in the catalogue now has nothing usable on the first screen, down
  from thirty when this work started.
- **The section below the tool is one line.** It was 682px, nearly a third of the whole page, and
  most of that was repetition: a related-tools list that appeared twice, links pointing at content
  sitting directly beneath them, and a feedback invite that the footer already carried. What is left
  is a single row: what the tool is used for, where the idea goes wrong, the questions, the guide,
  and the rest of the category.
- The feedback link moved into the footer, where it now names the tool you are on, so a report still
  arrives already knowing what it is about.
- Home, category, guide and information pages are unchanged. They are ToyTools' pages, so they keep
  ToyTools' header.

### Fixed

- Long tool names are never shortened in their own title bar. The bar grows instead.

## [alpha-v7.3.1] - 2026-08-09

A visual pass over the redesigned pages, fixing what only showed up once they were looked at on a
real phone rather than reasoned about in code.

### Changed

- **Tool marks are quieter.** The per-tool icon colours were stock bright palette values chosen
  before the site moved to Warm Paper, so every tool page had a neon square as its loudest element.
  They are now a muted, warm family that sits with the paper and the forest accent, with less gloss
  and gentler shading. Every category colour also passes the contrast bar for its white glyph, which
  three of them did not.
- **The Favourite button is a star alone on phones.** The word "Favourite" was 110px wide on a
  393px screen and was pushing tool names onto a second and third line. Titles that fit on one line
  went from 32 of 119 to 72.
- **The breadcrumb drops the current page on phones**, where it wrapped to two lines to repeat the
  name the heading gives two lines later. The full trail stays on wider screens and in the page's
  structured data.
- Twenty-three tools said "json", "jwt", "md5" or "csv" in lower case in their on-page headings,
  which read as a typo. They are capitalised properly now.

### Fixed

- Thirty-two tool pages showed an em-dash in their visible text, from engine notes and validation
  messages that the writing rule had never been able to see. Rewritten, and the build now checks
  engine prose for them. The HTML entity tool's reference table keeps its em-dash, since that
  character is the thing it exists to document.
- The tool icon floated to the middle of a heading that wrapped, instead of sitting on its first
  line.
- "Technical details" was the last disclosure on the site still drawing the browser's own arrow, so
  a single page could show three different ways of saying "this opens".

## [alpha-v7.3] - 2026-08-08

A ToyTools page used to open with a masthead: a large title, a description running to three lines on
a phone, a trust badge, an install button, and a horizontal rule. Measured across all 119 tools on a
Pixel 5, that spent a median 59% of the first screen before the tool began, and on 30 of them there
was nothing you could actually use on screen at all. This release turns the page around so the tool
leads and ToyTools signs its work.

### Changed

- **Every tool page now opens with the tool.** A tool's own icon, its name, one line, then the
  widget. Chrome above the tool fell from a median 59% of a phone's first screen to 34%, and the
  number of tools with nothing usable on the first screen fell from 30 to 6 (the remaining six are
  generators, where the result panel is meant to sit above the controls).
- **Tools wear their own icon.** The per-tool mark that has always been generated for the home
  screen now appears on the page, so 119 pages stop looking like 119 copies of one template.
- **Trust, installation and the ToyTools signature moved below the tool**, into a single quiet row
  reading "Powered by ToyTools ●". The brand still holds the nav, the page title and the footer.
- **Guides say they are guides**, with a `TOYTOOLS ● GUIDE` line above the title. A tool page has no
  such line, and its heading is smaller, so the two page types no longer open identically.
- Every tool has a short `tagline` for the line under its title. Descriptions stay long, because
  they are also the page's meta description.

### Added

- **Knowledge drawers below each tool**: what the tool is used for, where the idea goes wrong, and
  the questions. The first two were written for all 119 tools long ago and had never appeared
  anywhere on the site. Each drawer is closed by default and headed by the tool's own subject, so
  every page now describes itself to a search engine with something other than "Common Questions".
- A fold check that runs every tool on a Pixel 5 and fails the build if the chrome above a tool
  grows, so this cannot quietly come back.

### Fixed

- Seventeen tools were missing the words people actually search for. The HTML entity tool never used
  "escape", the uppercase converter never said "all caps", both YAML converters never said "yml",
  the MD5 tool never said "checksum", and the scientific calculator advertised "trig, logs" while
  people search "trigonometry" and "logarithm". Query targeting across the catalog went from 63% to
  75%.
- The install sheet's title was a page heading on all 119 tools, which meant every page told search
  engines about an install button instead of about the tool.
- The tool header drew a border the design system forbids, which is the line that most made a tool
  page read as an article.

## [alpha-v7.2.1] - 2026-08-08

Searching Google for ToyTools showed a title reading "ToyTools ● Lightweight, Private, Free" beside
a pale tan circle. Three adjectives about the site, no word anyone actually types, and a brand whose
first three letters say "toy" with nothing in the same line to correct the impression. The icon was
worse than plain: `favicon.ico` was a 32x32 file, below the square multiple of 48px Google asks for,
so the only qualifying icon was an SVG containing one muted circle, which is the shape most software
uses to mean "no icon at all".

### Changed

- The homepage title is now "Free Online Tools: Convert, Calculate, Encode ● ToyTools". It names
  three things a visitor can do before it names the brand, and fits in 56 characters so Google does
  not truncate it. The meta description carries the privacy claims instead, where they land after
  someone knows what the site is.
- The homepage `<h1>` was the single word "ToyTools", spending the page's strongest heading on a
  brand nobody searches for yet. It now reads "Convert, calculate, encode. In your browser." The
  brand still owns the nav, the title, the WebSite schema and the footer.
- The nav carries the site mark and a smaller wordmark. The mark does the recognising, so the
  brand reads at a glance while taking less of the eye than the tool a visitor came for.

### Added

- A site mark, composed by the same rules as the 119 tool install icons (`src/lib/icons/site-icon.ts`
  beside `tool-icon.ts`): a full-bleed forest field carrying the gold dot that already appears as
  "●" in every page title. Favicon and tool icons are now provably one family, and both are
  generated by `npm run icons:generate` rather than authored by hand.
- `favicon-48.png` and `favicon-96.png`, the sizes Google will actually accept, plus
  `apple-touch-icon.png` at 180 for pages that are not tools. Tool pages keep their own per-tool
  touch icon, so installing a tool still installs that tool rather than the site.

### Fixed

- The homepage Organization logo in JSON-LD pointed at an SVG, which has no intrinsic size and is
  ineligible for Google's logo treatment. It points at a 512px raster now.
- The homepage meta description and its WebSite schema description were two separate copies of the
  same sentence and could drift apart. They are one constant.


## [alpha-v7.2] - 2026-08-08

Searching the site for a tool that exists could return nothing at all. "quadratic formula
calculator" found no results, because the tool is a *Solver* and the ranker required every word of
a query to match, so the habitual word "calculator" vetoed it. Twenty-six phrasings from our own
research datasets, the ones that justified building each tool, returned an empty page. Separately,
the 2026-08-04 simulation rename had stripped the word "simulator" from every URL, title, H1 and
meta description in one commit, leaving it only in body prose where it carries almost no weight.
Nothing checked either of these, which is why both went unnoticed. Now something does.

### Added
- **A query coverage gate** (`npm run check:queries`), part of `npm run verify` and CI. It builds
  one corpus from evidence already in the repo (the `searchQueries` in `research/datasets/*.json`,
  every search alias, every knowledge keyword and entity alias) and asserts two things: that the
  intended tool is in the top 3 of the real ranker, and that a query's distinctive words appear in
  the built page's title, H1, an H2 or meta description. Body prose deliberately does not count.
  Both are ratchets that fail on a drop, and the report doubles as a content brief listing the exact
  phrases each tool is not yet earning.
- **A query targeting score in `seo:gate`.** The gate gained a `queryTargeting` criterion reading
  the artifact the coverage gate writes, so the corpus is defined once. A tool nobody has measured
  reports as unmeasured and skips the criterion rather than passing it.
- **Simulator vocabulary for every simulation, derived from its manifest.** "Pendulum Period
  simulator", "interactive Unit Circle" and their siblings are now generated rather than
  hand-listed, so a new simulation is searchable by the word people use for simulations without
  anyone remembering to type it into a tag list.

### Changed
- **Search matches the way people type.** Habitually appended nouns ("calculator", "tool",
  "online") and grammar words ("on", "a", "the") no longer veto an otherwise perfect match, and
  queries split on punctuation so formula-shaped searches like "V=IR" and "pv=nrt" resolve.
  "simulator" stays mandatory, because it distinguishes a simulation from a plain calculator, and so
  do "to" and "from", because they carry direction and "json to csv" is not "csv to json".
  Twenty-eight previously dead queries now find their tool, with no regressions.
- **Every simulation names itself on its stage.** The canvas panel was the one tile with no visible
  heading, carrying an `aria-label` alone; it now has an H2 in the words people search for.
- **The physics and applied-math category pages say what they hold.** "Physics" and "Applied Math"
  remain the nav labels, while the page title and H1 read "Physics Simulations" and "Interactive
  Math Simulations".
- **The SEO engine researches every tool type it ships.** Its query generator knew six tool-type
  nouns and had never been extended past the original developer utilities, so simulations,
  trackers, viewers and planners were researched with fewer query variants than a base64 encoder.

### Fixed
- Search results carried by a typo alone: "free fall" returned the lowercase converter, because
  "fall" is one edit from "all". A match must now be real somewhere before typo-forgiveness counts.
- Single letters matching inside unrelated words, which put every "Remove ..." tool above the Ohm's
  law calculator for "v = i r".
- "yml to json" resolving to the converter that does the exact opposite, because a verbatim alias
  tied a composite of separate word matches and lost the tiebreak alphabetically.
- "rem calculator" ranking "Remove Emoji" above the px-to-rem converter, because a partial-word
  prefix at the start of a name outscored an exact whole-word match.
- The Frequency and Period simulator never asking for "cycles per second", found by the new gate.

## [alpha-v7.1.1] - 2026-08-07

The homepage stopped listing tools and started describing the catalog. It led with all 58
directory entries as bare names, which rendered as roughly 9,800px of undifferentiated grey links
on a Pixel 5: complete, but unreadable, and silent about what any category actually does.

### Added
- **A category index on the homepage.** Eleven rows, two columns on desktop and one on a phone,
  each with an accent dot, the category name, its tool count, a one-line tagline and three named
  example tools. The examples are authored per category, so they can name the tools people arrive
  looking for, including ones the directory hides behind a collapsed group entry (BMI Calculator
  and TDEE Calculator both sat inside a single "Health Calculator" link before).
- **A "Browse all 119 tools" disclosure** holding the full directory. It ships closed, so the
  complete catalog is still one click and still one internal link away from the homepage without
  being the first thing anyone has to read.

### Changed
- The homepage is now 2,438px tall on a Pixel 5, down from 9,815px, and 1,465px on desktop.
- The hero states what the site actually is: "119 tools", "Everything runs in your browser",
  "No sign-up, nothing uploaded", replacing "Lightweight / Private". The tool and category counts
  moved into that line, so the old counter row at the foot of the page is gone.
- The homepage renders at content width (1100px) rather than shell width (1440px), which keeps
  the category rows a readable line length instead of stretching them across the viewport.

## [alpha-v7.1] - 2026-08-06

Keep Screen Awake rebuilt around the two things the tool is actually for: proving an invisible
promise, and being looked at from across a room. No URL changed, and no registration moved.

### Added
- **Ambient mode** replaces the old "Remove Distractions" corner text. A centred full-screen clock
  with the session state, two dim levels for a dark room, controls that fade after four seconds and
  return on a tap, and a slow drift so a phone left on for hours does not risk OLED burn-in. It is
  padded with `env(safe-area-inset-*)`, which the previous overlay was not, so nothing hides behind
  a notch or the home indicator.
- **A battery guard.** Where the Battery Status API is available the current charge is shown, and a
  session releases itself at 15% while unplugged. Keeping a display lit is the largest power draw a
  page can cause, so the tool that asks for it is the one that should watch the cost.
- **End-of-session alerts**: an optional chime, a vibration, and an optional browser notification. A
  timed session ends exactly when nobody is looking at the screen.
- **A today line** (`Today: 2 sessions / 48m awake`), matching the Pomodoro stats row.
- **A shareable session length.** Choosing a duration writes `?d=<minutes>` with `replaceState`, so
  `?d=30` reopens the tool set to 30 minutes without filling the back button.
- `Space` toggles the session, matching Pomodoro's shortcut.
- `tests/e2e/keep-screen-awake.spec.ts`: ten specs on desktop and Pixel 5. The tool previously had
  only generic smoke coverage despite being the most stateful thing in its category. The Wake Lock
  API is stubbed via `addInitScript` because a headless browser is not a visible screen.

### Changed
- The widget is now composed from `IoPanel` instead of hand-written panel markup, and the timer is a
  hero numeral inside a progress ring rather than `--text-xl` body text. The answer is the timer;
  it used to render at the same size as the word "Sleeping".
- **The primary control is a full-width button, not a 32x18px switch.** The one control the tool
  lives by was a quarter of the platform's 48px minimum touch target. Every control in the widget
  now has a visible `:active` state, since phones have no hover.
- Mobile order is answer-first (`stackOrder="output-first"`): status above setup, not below it.
- Duration presets are visible on arrival instead of hidden behind a "Tool Settings" disclosure, and
  read as intents ("Until I stop") rather than glyphs (the bare infinity symbol).
- Six competing status elements collapsed to one: the ring glows gold while a lock is held.
- Settings moved from two dot-namespaced `localStorage` keys to `ToyTools.state`, so they now ride
  along in `ToyTools.data` exports. Existing keys migrate on first load.
- Unsupported browsers get the exact device setting for their platform instead of one generic line.
- The FAQ and guide said Safari and Firefox did not support the Wake Lock API. Safari has shipped it
  since 16.4 and Firefox since 126, so the tool's own compatibility answers were turning users away
  from a feature their browser had.

### Fixed
- **A lock dropped while the tab stayed visible was never re-acquired.** The release handler only
  registered a `visibilitychange` listener, which cannot fire on a page that never became hidden, so
  a lock revoked by a battery saver or an OS power policy was gone permanently while the UI went on
  showing "Awake" over a sleeping screen. Re-acquisition is now attempted every second from the
  ticker whenever the session is running, the page is visible and no lock is held, and a lock that is
  gone is reported as "Lock lost, reconnecting" rather than hidden. Pinned by an e2e spec.
- A failed re-acquire called `setInactiveState()`, which never cleared the interval, leaving the
  timer running behind a "Sleeping" label until it fired a completion for a session that was not
  running. Every visible element now derives from one state object in one `render()`.
- The status label faded out and swapped text on a 150ms timeout, so rapid toggling could settle on
  the wrong label, and the status was invisible at the exact moment it was needed.
- `aria-live="polite"` sat on the ticking numerals, making a screen reader announce the clock once a
  second forever. The live region now carries state changes only.
- The custom-minutes ceiling was enforced by the `max` attribute alone, so a typed `9000` was
  accepted as 150 hours. Clearing the field no longer silently leaves the previous duration armed.

## [alpha-v7.0.1] - 2026-08-06

### Fixed
- `npm run version:bump` inlined its description argument straight into a single-quoted TS string
  literal, so a summary containing an apostrophe wrote a `src/lib/version.ts` that no longer
  parsed: the bump meant to record a release was the thing that broke the next build. Backslashes,
  quotes and newlines are now escaped, and the value round-trips exactly.

### Changed
- `CLAUDE.md` states the versioning rule the project had been following by habit: a PR that adds or
  modifies a tool is a minor bump, one that adds a category or an engine is a major bump, anything
  else that ships is a patch, and every one of them writes a CHANGELOG entry in the same PR.

## [alpha-v7.0] - 2026-08-04

Acting on `docs/analysis/2026-08-03-text-cluster-ranking-factors.md`, which found that the text
cluster ranks because of structure rather than content depth. No previously live URL broke.

### Added
- Five tools on the existing `wellness` engine, taken from the top of `npm run research:next`:
  **BMR Calculator**, **Calorie Deficit Calculator**, **Protein Intake Calculator**,
  **One Rep Max Calculator**, and **Running Pace Calculator**. Each ships with a guide, six FAQs,
  and a knowledge overlay, and each passes `seo:gate`.
- Per-calculator code splitting for the wellness engine (`src/lib/engines/wellness/lazy.ts`). A page
  now loads only the calculator it declares on `data-wellness` instead of all eleven, which cut
  wellness page JS from 24.1 KB to 13.1 KB gzipped and makes further fan-out on that engine free.
- Four tool groups on clusters that already shared an engine and pattern but linked only the three
  siblings `RelatedTools` derives: `body-metrics` (11 members, "Health Calculator"),
  `growth-calculators` (6), `everyday-calculators` (6), and `health-trackers` (3).

### Changed
- Every physics and applied-math simulation was renamed from what it is to what people search for:
  `pendulum-simulator` became `pendulum-period-calculator`, `shm-spring-simulator` became
  `simple-harmonic-motion-calculator`, `quadratic-equation-explorer` became
  `quadratic-equation-solver`, and eleven more. The pages themselves are unchanged; only the name
  and the address moved.
- All fourteen retired URLs serve a noindex stub that meta-refreshes to the new page and declares it
  canonical, so they hand over their link equity instead of falling through to the 404 page. The
  redirect route is now a rest param (`src/pages/tool/[...oldPath].astro`), because a slug rename
  keeps its segment and a per-segment stub route would collide with the generated tool route.
- The health calculators' above-the-fold rule now pins the hero answer and the start of its chart
  rather than the whole chart: the group switcher's pill row costs about 56px, which the three
  tallest calculators no longer have to spare.

### Fixed
- `src/lib/runtime/index.ts` was not awaiting an engine's `attach()`, so an async attach would never
  have finished before `TT.ready` flipped. The type already permitted `Promise<void>`.
- Numeric fields defaulting to zero are marked optional on the new calculators. `SmartInput` renders
  such a field blank, and the widget refuses to compute while a required field is blank, so the
  calorie-deficit goal weight and the running-pace hours and seconds silently blocked the result.

## [alpha-v6.0] - 2026-07-30

### Added
- Feedback & Product Discovery system at `/feedback/`: a structured form that collects **user problems** rather than feature requests (what are you trying to do, how do you do it today, what is frustrating, what would the ideal tool do), plus bug reports, improvement requests, and general feedback.
- Delivery is **`mailto:` only, with no third party of any kind**. A static page cannot send email, so the page composes the message and hands it to the visitor's own mail client. No backend, no relay, no access key, no setup.
- The composed message is always shown on the page with a Copy button and the address in selectable text, because a `mailto:` fails silently on a machine with no mail client configured.
- Feedback core (`src/lib/feedback/`): `templates.ts` owns both the form's questions and the email they produce as a single contract, pinned character for character by `templates.test.ts` so inbox filters cannot break silently. 100% line coverage across the module.
- `FeedbackLink`, auto-included by `ToolLayout`, so all 109 tools inherit one quiet entry point with zero per-tool edits.
- Bug-report reproduction opt-in (unticked by default) that attaches what the visitor had typed into the tool they came from, gated at **build time** by `allowsInputCapture(engine, pattern)`: on `jwt`, `hashing`, `encoding`, and `generate-credential` tools the capturing script is never even emitted.
- `'page'` content type in the Content Manifest (`STANDALONE_PAGES`), so standalone indexable pages reach the sitemap and IndexNow from the same single source the registry-derived surfaces use. New `sitemaps/pages.xml` bucket.
- `docs/feedback.md`: the email contract, the Gmail filter recipes, and the honest costs of the mailto approach.

### Changed
- Search no-results state now carries the unmatched query into `/feedback/?type=new&q=…`, turning the clearest unmet-demand signal on the site into a prefilled suggestion instead of discarding it.
- 404 page cancels its five-second redirect home on any interaction, so the new suggestion link is not yanked away mid-thought.
- Sitewide footer carries a "Suggest a tool" link.

### Fixed
- Over-long `mailto:` bodies are trimmed on whole code points rather than characters. Slicing mid-emoji leaves a lone surrogate and `encodeURIComponent` throws `URIError` on it, and the fitting loop measures encoded length because it is not proportional to character count.

## [alpha-v5.0] - 2026-07-16

### Added
- Applied Math category (the 100th tool milestone): Unit Circle Explorer, Quadratic Equation Explorer, Probability Lab (math-lab simulation domain), and Fraction, Combinations & Permutations, and Prime Factorization calculators (new math engine, BigInt-exact with worked steps).
- Math Calculator Engine (`src/lib/engines/math/`) exposed as `ToyTools.runMath`, consuming the platform SmartField/InteractiveResult layers via the shared MathWidget.
- One-viewport simulation dashboard: canvas, controls, live measurements, graph, formula, and narrative as reorderable tiles with spatially-truthful arrows; graph y-axis header row.
- Research Intelligence Engine `algorithmicFit` signal: every candidate tool is scored on whether a deterministic algorithm (vs AI) serves the need.

### Changed
- Demand-mapped FAQ expansion on the six math tools (+18 questions, each targeting a declared search intent).

## [alpha-v4.0] - 2026-06-29

### Added
- Money & Finance category with the first five tools: Compound Interest, Rule of 72, Inflation, Savings Goal, and Emergency Fund calculators.
- Finance Engine (`src/lib/engines/finance/`) — a never-throwing, registry-driven calculation engine exposed as `ToyTools.runFinance`.
- Reusable, engine-agnostic platform layers that finance is the first consumer of:
  - Smart Input system (`src/components/inputs/`, `src/lib/inputs/`) with natural-number parsing, adaptive stepping, grouped/compact formatting, presets, and full keyboard/touch accessibility.
  - Interactive-result + visualization contracts (`src/lib/results/`, `src/lib/visualization/`).
  - Experience layer (`src/components/experience/`) — `ExperienceRenderer` with a config-driven section layout, capability flags, progressive disclosure, and UI-state contract.
  - Concept and worked-example registries (`src/lib/concepts/`, `src/lib/examples/`) and cross-tool interaction memory (`ToyTools.prefs`).
- Full guides, FAQs, and knowledge-graph entries for all five finance tools.
- Content Intelligence and Research Intelligence integration for the finance ecosystem, plus an evidence-backed expansion roadmap (`docs/finance-roadmap.md`).

### Info
- New finance utility tools now available.

## [alpha-v1.0] - 2026-06-07

### Changed
- Major UI revamp under progress — comprehensive design system updates

### Info
- New text utilities now available

## [alpha-v0.2.0] - 2026-06-08

### Added
- Text processor system for transform/cleanup operations
- Per-case converter tools (uppercase, lowercase, title-case, sentence-case, camel-case, snake-case, kebab-case)
- Text cleanup tools (remove extra spaces, blank lines, duplicates, trim, normalize whitespace, remove tabs)
- Shared `TextProcessorWidget` component for consistent UI

### Fixed
- WCAG AA contrast failures across text tokens, navigation, and badges
- Improved color token compliance with accessibility standards

### Changed
- Lengthened 4 tool meta descriptions to meet 50-character minimum for SEO

## [alpha-v0.1.0] - 2026-01-15

### Added
- Initial public release
- Text analysis tools (word counter, character counter, sentence counter, paragraph counter, reading time)
- Developer tools (Base64 encoder/decoder)
- Productivity tools (todo list, notepad, keep-screen-awake, pomodoro timer)
- Number utilities (percentage calculator)
- Dark mode support
- Analytics integration (GA4)
- Responsive design with mobile-first approach
- SEO pipeline (research, extraction, auditing)
