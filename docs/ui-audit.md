# UI audit: portfolio homepage and indexable pages

Audit date: 2026-11-20. Branch: `portfolio-skills-upgrade` (from `fix/target-role-link` at `dfc31f2`).
Method: source reading plus a production build (`npm run build`) served locally and captured with
Playwright at 390×844 and 1440×900 on `/`, `/ar`, `/how-i-build-agents`, `/blog`, `/resume` and
`/systems/guardrailai`.

This file sits in `docs/` instead of improve-ui's default `design-plans/` folder because the owner asked for it here.

## improve-ui

## Design language
- Audited surface: the single-page homepage (`src/app/page.tsx`) and its hero (`src/components/Hero.tsx`), with the
  indexable secondary routes for metadata.
- Design sources: `CLAUDE.md` §2 "Frontend conventions"; tokens in `src/app/globals.css` (`:root` dark, `.light` override);
  `tailwind.config.ts`. No `DESIGN.md` existed before this branch.
- Documented decisions: dark "Midnight Carbon" base; cyan (`--brand`) is the only interactive colour; `--brand-soft` for
  long body copy; `--violet` and `--gold` ambient only; no literal hex or `zinc-*` in components; framer-motion is banned and
  motion uses `.reveal` and CSS keyframes; one reduced-motion block in `globals.css`.
- Governing owners and consumers: `globals.css` tokens → `Button` (8 variants) / `Card` → every section component.
- Explicit exceptions: `opengraph-image.tsx` and `GitHubHeatmap.tsx` keep literal hex; eight light/dark-paired legacy
  files are deferred (listed in CLAUDE.md §2).

## Findings
| # | Problem | Evidence | Proposed change | Scope | Confidence |
| --- | --- | --- | --- | --- | --- |
| 1 | On phones, the hero's primary action is below the first screen. | Measured at 390×844: `a[href="#engagements"]` top = **932px** (screen height 844). At 1440×900 it is at 724px, inside the first screen. Before the buttons, the mobile column stacks the badge, name, title, thesis and three paragraphs (`Hero.tsx`), whose comment states the order "identity → role → thesis → supporting → capabilities → action". | On screens below `lg`, show the button row and secondary links right after the thesis, and the three supporting paragraphs and capability line after them, using CSS `order` (DOM and copy unchanged, desktop unchanged). | `Hero.tsx`, mobile only | High (measured) |
| 2 | Small helper text drawn at 40–70% alpha fails the contrast the token system was built to give. | `--muted-foreground` on `--background` = 6.77:1 (dark). At `/70` → 3.74:1, `/60` → 3.01:1, `/50` → 2.40:1, `/40` → 1.92:1 (WCAG AA for small text is 4.5:1). 29 `text-muted-foreground/{40,50,60,70}` uses in live components, e.g. `Contact.tsx` affiliations note at `text-[11px] … /50`. | Use the token at full strength, `text-muted-foreground`, on those text nodes. Borders and backgrounds are untouched. | live-path components + `/blog`, `/resume` | High (computed) |
| 3 | Shared links to `/how-i-build-agents` and `/resume` show the homepage's card and URL. | Built HTML: `/how-i-build-agents` has canonical `/how-i-build-agents` but `og:url` = homepage and `og:title` = the homepage title. `/resume` has `og:url` = homepage and no canonical. Cause: the root layout's `openGraph` (with `url`) is inherited by every route that does not set its own. | Give both routes their own `openGraph` (title, description, url, `OG_IMAGE`) and `/resume` a canonical, following the pattern `/blog` already uses. | 2 route metadata files | High (built output) |

## Improve first
Finding 1. It is the only one that changes what most visitors do: on a phone, they now see the "Hire me" action on
the first screen, and none of the copy changes.

## baseline-ui and impeccable (spacing, hierarchy, typography)

impeccable's setup launcher was **not run**: it may download a binary, which the owner's rules forbid. I read
the project context directly instead.

- Already compliant (false positives from a grep pass): `text-wrap: balance` on `h1–h3`, `text-wrap: pretty` on `p`
  and `tabular-nums` on `body` are set globally in `globals.css`; no `h-screen`; one reduced-motion block.
- Hierarchy: Finding 1 above. The hero shows six text levels before an action on mobile.
- Section heading scale is not uniform: `h2` uses `text-3xl` (DeliveryEvidence), `text-3xl md:text-4xl`
  (AudiencePaths), `text-3xl md:text-5xl` (Services, About, Contact, Hackathons) and `text-4xl lg:text-5xl`
  (Projects, Blog, FlagshipCaseStudies, AgentEngineering). No repo source states which scale is the rule, so I am
  **not changing it**. DESIGN.md records it as an open decision.
- Floating buttons (WhatsApp, chat) cover hero body text at 390px. They are expected behaviour for floating buttons;
  reported, not changed.
- The `safe-area-inset` rule does not apply: the site does not set `viewport-fit=cover`, so `env(safe-area-inset-*)` is 0.

## fixing-metadata
- Finding 3 above (`og:url` / `og:title` inherited from the homepage).
- `/resume` meta description says "Agentic AI Engineer, Multi-Agent Systems Architect, Enterprise AI Strategist". It is
  copied from the page's own header (`resume/page.tsx:389`). That is a **content mismatch** with the owner's title, so it is
  listed for the owner and not changed.
- Homepage: title, description, canonical, og:url, og:image, JSON-LD `Person` and `robots` all agree. Legacy routes are
  `noindex, nofollow`. `robots.ts` hard-codes `BASE_URL` instead of importing it from `@/lib/seo` (same value; low value to change).
- A stale code comment in `layout.tsx` says "Systems Engineer" above the correct `System Engineer` title string.

## fixing-motion-performance
- Compliant: reveals use `animation-timeline: view()`; the scroll progress bar uses `scroll()`; there is no scroll-event JS;
  glass blur is dropped on `(update: slow)` and reduced transparency.
- `globals.css` says every "AI-SYSTEM MOTION PRIMITIVE" is transform/opacity only. `data-flow` animates
  `stroke-dashoffset`, a **paint** property. It runs infinitely on the hero diagram (8 small SVG paths) and is not paused
  off-screen. The surface is small, so the cost is low. Fix: correct the comment now; an IntersectionObserver pause would
  add client JS for little gain, so it is deferred.
- Dead code: `NeuralField.tsx`, `BootSequence.tsx` and `TechMarquee.tsx` are imported nowhere. TechMarquee is kept on
  purpose (see `page.tsx` comment). Reported, not deleted.

## vercel-composition-patterns
- React 18.3: the React 19 rules (`no-forwardRef`, `use()`) do not apply.
- No boolean-prop sprawl: shared primitives carry one or two booleans (`asChild`, `thinking`).
- `Projects.tsx` is 2,160 lines holding data, English and Arabic copy, and rendering. CLAUDE.md already records it as known debt
  pending an i18n story. Splitting it is **high risk** and out of scope here.

## writing-guidelines (copy clarity only, no facts changed)
Rules fetched from `vercel-labs/writing-guidelines` (written for docs; applied only where they fit UI copy).
- `src/i18n/en.json:467` (`contact.subheadline`): a rhetorical question, the filler word "just", and an exclamation mark.
  → "Have a project idea, want to collaborate, or want to say hello? Send me a message."
- `agentEngineering.harness.desc` (41 words) and `agentEngineering.graph.desc` (45 words) are single sentences over the
  20-word target. They are dense technical claims, so they are reported, not rewritten.
- `hero.headline` uses a metaphor verb ("move from reasoning to reliable execution"). It is the owner's positioning line,
  so it is reported, not changed.
- 16 of 483 English strings use an em dash as punctuation. That is a style rule from docs writing, so it is not applied
  site-wide.
