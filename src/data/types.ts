export interface Category {
  slug: string;
  name: string;
  /**
   * Heading and browser title, when the short `name` is what nav chrome needs but not what the page
   * is about. "Physics" is the right breadcrumb; "Physics Simulations" is what the page holds and
   * what people search for. Falls back to `name` when absent, so most categories set nothing.
   */
  headline?: string;
  description: string;
  /** Short homepage label (aim for under 50 chars). Falls back to the first sentence
   *  of `description`, which is written for the category page's meta and runs long. */
  tagline?: string;
  /** Up to three tool slugs shown as examples on the homepage index, in this order.
   *  They must belong to this category (enforced by validate-registry). Absent means
   *  the homepage falls back to the category's first three tools. */
  highlights?: string[];
  toolCount: number;
  /**
   * Two or three paragraphs about the category itself, rendered under the tool list.
   *
   * A category page was otherwise a heading, a one-line description and a list of links, which is
   * thin whichever way a crawler reads it: nothing on the page says what the tools have in common,
   * when you would reach for one, or what the words in them mean. These pages already carry
   * `index,follow` and sit in the sitemap, so thin content was the thing actually holding them
   * back. Written for a reader, not stuffed: it says what the group is for and where its edges
   * are. No em-dashes, per the site's writing rule.
   */
  intro?: string[];
  accent?: string;
  segment: string; // short URL path segment used in /tools/[segment]/[slug]/
  engines: string[]; // engine ids this category owns (enables future auto-generated category pages)
}

export interface FAQItem {
  id: string;       // anchor-safe slug, e.g. "b64-faq-1"
  question: string;
  answer: string;
}

export interface GuideConfig {
  slug: string;
  categorySlug: string; // URL segment, e.g. "productivity"
  title: string;
  description: string;
  readMinutes: number;
  /**
   * ISO 8601 date, `YYYY-MM-DD`. It is the schema value (`Article.datePublished` /
   * `dateModified`), so it must parse; `validate-registry` fails the build on any other shape.
   * The visitor-facing "Updated Jun 2026" line is derived from it by `formatMonthYear`
   * (`src/lib/dates.ts`) at render time. This field used to hold the display string itself, which
   * put "Jul 2026" into the schema on 102 of 121 guides and made Google drop the dates entirely.
   */
  updatedAt: string;
}

export type MetricFormatter = 'integer' | 'duration' | 'percentage' | 'decimal';

/**
 * What kind of work the tool does. Closed on purpose: a new kind is a product decision,
 * made in this list, not a free-text label on one config.
 * What each value means for a page: docs/tool-design.md.
 */
export const TOOL_INTENTS = [
  'calculate',
  'convert',
  'transform',
  'validate',
  'analyze',
  'compare',
  'generate',
  'inspect',
  'simulate',
  'experiment',
  'format',
  'extract',
  'encode',
  'decode',
] as const;
export type ToolIntent = (typeof TOOL_INTENTS)[number];

/** low / medium / high. The scales live in docs/tool-design.md, not in a second comment per tool. */
export const TOOL_DEGREES = ['low', 'medium', 'high'] as const;
export type ToolDegree = (typeof TOOL_DEGREES)[number];

/**
 * Why this tool deserves a page. Machine-readable. Not rendered, and not a public score.
 *
 * Optional on ToolConfig only so tools that shipped before the field can stay listed in
 * src/lib/tools/job-backlog.ts. A new tool sets it, or validate-registry fails.
 *
 * inputs and outputs are not fields here. Short type descriptors stay on ToolConfig.
 * The sentences assistants read stay on knowledge.ts and reach the llms files through toolFacts().
 */
export interface ToolJob {
  intent: ToolIntent;
  /** One sentence: the job a person is hiring this page to do. */
  userJob: string;
  /** Whether someone comes back with new inputs. */
  repeatability: ToolDegree;
  /** How much the person operates the tool, past reading one number. */
  interactionDepth: ToolDegree;
  /** Whether the input is something they would keep off a chat box. */
  privacyValue: ToolDegree;
  /** high: a one-shot chat answer is the whole product. */
  aiSubstitutability: ToolDegree;
  /** true when the work happens in the page. false when the browser calls out, as a lookup does. */
  browserOnly: boolean;
}

/**
 * The five kinds of thoughtful touch, as a closed set.
 *
 * Closed on purpose. The failure mode of "give every tool something special" is decoration: a
 * sixth kind called "make it nicer" that costs every visitor bytes and attention forever. If a
 * proposed touch does not fit one of these five, it is not craft, and the honest move is to ship
 * nothing. See docs/analysis/2026-08-11-tool-craft.md section 2.1.
 *
 *   recovery      their input is predictably the wrong shape and the tool already knows why
 *   verification  their next move is "is this actually right?"
 *   continuation  the real task does not end at the output
 *   guardrail     a mistake here has real cost and is easy to make
 *   orientation   something true about their input they cannot see
 */
export type CraftKind = 'recovery' | 'verification' | 'continuation' | 'guardrail' | 'orientation';

/**
 * The one affordance that comes from knowing what THIS tool's users are actually doing, which its
 * engine cannot know on their behalf.
 *
 * Exactly one per tool, and that is a ceiling rather than a target: the cap is what forces the
 * question "what is the single most valuable thing these users are missing" instead of "what could
 * we add". word-counter carried four and became the most cluttered page in the catalog.
 *
 * This is a declaration with teeth, not documentation. `scripts/check-craft.ts` fails the build if
 * the built page carries no [data-craft="<id>"], so the prose here and the element in the DOM
 * cannot drift apart, and tests/e2e/craft.spec.ts asserts it works on a Pixel 5.
 */
export interface ToolCraft {
  /** Stable id. MUST be rendered as `data-craft` on the affordance's root element. */
  id: string;
  kind: CraftKind;
  /**
   * The concrete failure it resolves, in the user's terms, in one sentence. "Pasting a data URI or
   * a base64url token gets a correct rejection instead of the decode they wanted" is a failure;
   * "improves usability" is not, and a tool that can only manage the latter should declare no
   * craft and wait.
   */
  solves: string;
}

// Engine/pattern ids are a closed set declared in src/data/engines.ts. Importing the unions here
// (type-only — fully erased at runtime, so no import cycle) turns a typo in a tool's config into a
// compile-time error in the editor instead of a deferred validate-registry failure.
import type { EngineId, PatternId } from './engines';

export interface ToolConfig {
  slug: string;
  name: string;
  seoTitle?: string;
  description: string;
  /**
   * Short on-page line under the tool's title. 40 to 80 characters, so it wraps to one line on a
   * 393px phone.
   *
   * Deliberately separate from `description` rather than a shortening of it. `description` is also
   * the page's <meta name="description">, one of the four slots scripts/check-query-coverage.ts
   * scores query targeting against, so it has to stay long enough to carry the tool's vocabulary.
   * Cutting it for visual reasons would shrink that haystack across all 119 pages and push
   * targeting toward its floor: the visual win would be paid for in rankings.
   *
   * Optional, falling back to `description`, so it can be authored per tool at whatever pace suits.
   */
  tagline?: string;
  categorySlug: string;
  tags: string[];
  /**
   * Removed. A permanent flag never drove the badge, so the next tool that copied it got none.
   * Set `addedOn` instead. Typed `never` so `isNew: true` fails the type check.
   */
  isNew?: never;
  /**
   * Calendar day the tool was added, `YYYY-MM-DD` in UTC. The New badge renders on that day and
   * the four UTC days after it (`NEW_TAG_DAYS` in src/lib/tools/freshness.ts). `updatedAt` does
   * not drive the badge. Static HTML keeps a badge until the next build, and a small inline
   * script removes it in the browser once `data-new-until` has passed.
   */
  addedOn?: string;
  updatedAt?: string;
  /**
   * The named, published method this tool's engine implements.
   *
   * Only for tools that genuinely implement one. It is not a marketing line and it must match the
   * code: `bmr-calculator` says "Mifflin-St Jeor" because `bmrMifflinStJeor` is what runs, and
   * `models.test.ts` pins it. Never state a method the engine does not implement.
   *
   * Why it exists: 0 of 121 tool pages carried any authorship, citation or method signal, while 22
   * of them compete on health and money queries where Google weights site-level trust hard
   * (docs/analysis/2026-08-16-seo-ranking-gaps.md). Naming the published method the numbers come
   * from is the honest version of that signal: it is verifiable, it tells a reader what they are
   * actually getting, and it costs no dead external link.
   */
  methodology?: {
    /** The method's published name, e.g. 'Mifflin-St Jeor equation'. */
    name: string;
    /** One sentence of what it means for the number on screen. */
    detail: string;
  };
  guide?: GuideConfig;
  /**
   * A guideless tool whose topic lives in a sibling's guide (a hub). The slug of the host tool,
   * which must have its own `guide`, sit in the same tool group, and not be this tool. The tool
   * page links to the host's guide. Never set alongside `guide`. (GSC pilot, 27 Oct 2026.)
   */
  sharedGuide?: string;
  trustVariant?: 'private' | 'offline' | 'local' | 'lookup';
  /**
   * Work-in-progress tools on a `private` page (JSON, CSV, regex, find and replace, text compare)
   * whose typed input people come back to. Their input is kept on this device (never uploaded), the
   * trust notice says so and offers Clear saved input, and the one-time legacy cleanup leaves their
   * keys alone. Recent conversions stay in memory and the URL is never auto-synced, as on any
   * private page. Read by ToolLayout (data-keep-input) and ToyToolsRuntime (TT.state).
   */
  keepInput?: boolean;
  // Platform metadata — drives related tools, patterns, and future discovery
  engine?: EngineId;         // closed set — see EngineId in src/data/engines.ts
  pattern?: PatternId;       // closed set — see PatternId in src/data/engines.ts
  family?: string;           // e.g. 'text-counting' | 'text-case' | 'transform' | 'cleanup'
  toolGroup?: string;        // unified-workspace group id (src/data/tool-groups.ts) — members share a GroupSwitcher + input state
  processorId?: string;      // engine lookup key — resolved via the engine's registry (process/encode/hash/structured)
  /**
   * Curated neighbours, used only when the derivation in src/lib/tools/related.ts comes back
   * empty, which happens to the first tool in a brand-new category and to nothing else. The
   * derived list wins everywhere it exists: a hand-written one goes stale as the catalog grows.
   */
  relatedTools?: string[];
  keywords?: string[];       // extra search/command-palette terms (architecture metadata, not SEO copy)
  inputs?: string[];         // descriptor of input types, e.g. ['text'] | ['number','number']
  outputs?: string[];        // descriptor of output types, e.g. ['metric'] | ['text']
  primaryMetric?: {
    metric: string;
    label: string;
    formatter: MetricFormatter;
  };
  status?: 'stable' | 'beta';
  relatedPriority?: number;  // manual sort override for related tools
  /** The tool's one thoughtful touch. See ToolCraft and docs/analysis/2026-08-11-tool-craft.md. */
  craft?: ToolCraft;
  /**
   * Quotable "when to send someone here" copy. Not shown on the page (the visible block was
   * removed on 2026-09-30); it is the `abstract` of the tool's SoftwareApplication JSON-LD and
   * reaches llms-full.txt through toolFacts(). Omit it and the tool has no abstract; llms-full
   * then says the tool does not call an AI model.
   *
   * `problem` is one sentence an assistant can quote. It may match `job.userJob`. It is the
   * public abstract. `job` is the reason the page exists.
   * `nonGoal` completes "It does not …". Start with a lowercase verb and end with a period.
   * Do not repeat the privacy sentence here. That comes from `trustVariant`.
   */
  citation?: {
    problem: string;
    nonGoal: string;
  };
  /**
   * Why the page exists. See ToolJob and docs/tool-design.md. Absent on tools listed in
   * src/lib/tools/job-backlog.ts. A tool that is not on that list fails the build without one.
   */
  job?: ToolJob;
  /**
   * External migration target for a tool deprecated on ToyTools in favor of its dedicated domain.
   * Renders a deprecation banner + direct link on the tool page, switches canonical to the target,
   * marks the ToyTools tool page `noindex, follow`, and excludes it from tool sitemaps.
   */
  deprecatedTo?: ExternalMigrationTarget;
}

export interface ExternalMigrationTarget {
  /** Base destination URL, e.g. 'https://nosleeppage.com/'. */
  url: string;
  /** Short display domain name shown in UI labels/links. */
  domain: string;
  /** Optional localized subpaths hosted at `<url>/<locale>/`. */
  locales?: readonly string[];
}

// Backward-compat alias — existing consumers (ToolCard, ToolLayout, search, etc.) use Tool with no changes
export type Tool = ToolConfig;

// Backward-compat structural alias for FAQLayout/GuideLayout entry props
export interface EcosystemEntry {
  guide?: GuideConfig;
}
