# Blackforest Supply: lead-generation website

Kilowott project for the agency **iGrow**. Client: **Blackforest Supply**, a Columbus, Ohio distributor of exterior building systems and specialty materials for data centers and mission-critical projects.

**Goal: turn visits into quote requests.** The three things that matter most, in order:
1. The quote forms (multi-step, on every solution page and on Contact).
2. The role-prefilled contact flow (`/contact/?role=...` and the planner's `?scope=...&project_type=...&stage=...` hand-off).
3. The free lead-time check (home page section with sample gantt + mini form).

Reference design (match it): https://salesteam-create.github.io/blackforestsupply-kilowott-prototypes/site/index.html
The prototype is plain HTML/CSS/JS. We are porting it to Astro, not redesigning it.

## Stack (fixed)
- **Astro only**, **TypeScript** (strict). Pages are prerendered (static HTML); the only server code is `POST /api/quote` (`prerender = false`), so the build uses `@astrojs/node` in `standalone` mode. Hosted on **Railway**.
- **Email via Resend** from the `/api/quote` endpoint. Secrets and addresses come from env vars only (see `.env.example`).
- **No CMS, no Sanity.** All content lives in the repo. Astro content collections for the 7 solution pages and the FAQs.
- **GSAP + ScrollTrigger** for animation, as in the prototype. Install from npm and import in modules. Do not load from a CDN.
- Plain CSS (global tokens + component-scoped `<style>`). No Tailwind, no UI framework, no React/Vue islands unless a later decision says otherwise.
- Self-hosted fonts and media. No third-party runtime requests.

## Out of scope. Do not add
- **No GTM, GA4, or any tracking or analytics scripts.** This includes pixels, heatmaps, chat widgets, and consent-manager scripts that load vendors.
- The prototype has a `dataLayer` `track()` helper and `data-track` attributes. **Do not port them.** Drop the helper, the `quote_step` / `quote_submit` / `cta_click` / `faq_open` / `hero_video` / `planner_change` / `consult_slot` events, and every `data-track` attribute.
- Analytics comes in a later phase. `BaseLayout.astro` has one clearly marked spot (`GTM PLACEHOLDER`) where the snippet will go. Leave it empty until then.
- **No UTM / gclid / first-touch / `localStorage` attribution** for now. The only URL-driven state kept is the form prefill from the query string (`?role=` and the planner hand-off keys).
- No CMS, no Sanity, no headless anything.

## Pages (11)
| Route | Source |
|---|---|
| `/` Home | `src/pages/index.astro` |
| `/exterior-architectural-systems/` | solution collection, `kind: group`, no. 01 |
| `/envelope-performance-components/` | solution collection, `kind: group`, no. 02 |
| `/high-end-interior-finishes/` | solution collection, `kind: group`, no. 03 |
| `/adaptive-technology-interiors/` | solution collection, `kind: group`, no. 04 |
| `/data-center-evolution/` | solution collection, `kind: service`, no. 05 |
| `/operational-construction-support/` | solution collection, `kind: service`, no. 06 |
| `/prefabricated-modular-solutions/` | solution collection, `kind: service`, no. 07 |
| `/about/` | `src/pages/about.astro` |
| `/contact/` | `src/pages/contact.astro` |
| `/privacy/` | `src/pages/privacy.astro` |

All 7 solution pages render from one route, `src/pages/[slug].astro`, via `getStaticPaths()` over the `solutions` collection. Numbering 05 to 07 for the services is inferred from the prototype's card order and needs a check against the other pages.

## Design tokens (extracted from `styles.css`)

### Color
| Token | Value | Use |
|---|---|---|
| `--white` | `#fff` | page background |
| `--grey` | `#f7f7f7` | `.sec--grey` section bands |
| `--grey-2` | `#eeeeee` | fills, dividers |
| `--ink` | `#111` | body text, primary button |
| `--ink-2` | `#454545` | lede / secondary text |
| `--ink-3` | `#6e6e6e` | micro text, notes |
| `--line` | `rgba(17,17,17,.10)` | hairlines |
| `--line-2` | `rgba(17,17,17,.18)` | stronger hairlines |
| `--gold` | `#b8955a` | accent, focus ring, dots |
| `--gold-l` | `#d2b47f` | accent on dark, selection, hover on dark |
| `--gold-d` | `#8a6a33` | eyebrows and links on light |
| `--green` | `#242b1d` | deep olive surface |
| `--green-2` | `#2f3826` | olive surface, raised |
| `--black` | `#121212` | `.sec--black` ("How we work") |
Other literals in the prototype: closing CTA fallback `#0d1a22`; `theme-color` `#ffffff`.

### Fonts (all self-hosted `.woff2`, `font-display: swap`)
| Token | Family | Files |
|---|---|---|
| `--f-head` | `'Geist'`, system-ui, sans-serif | 400, 500, 600 (latin) |
| `--f-body` | `'Google Sans Flex'`, system-ui, sans-serif | one variable file, weight 300 to 700 |
| `--f-mono` | `'Geist Mono'`, ui-monospace, monospace | 400 (eyebrows, uppercase, `.08em` tracking) |
Headings use weight 500 with tight negative tracking. Preload Geist 500 and Google Sans Flex. Body is `line-height: 1.6`, antialiased.

### Type scale
`--fs-body` 1rem (.9688rem at 640px and below) · `--fs-sm` .875rem · `--fs-xs` .75rem · `--fs-lede` 1.0625rem (1rem at 640px and below) · `--fs-lede-lg` clamp(1.0625rem, 1rem + .3vw, 1.1875rem) · `--fs-h1` clamp(2.4rem, 1.6rem + 3.2vw, 4.25rem) · `--fs-h1-md` clamp(2.1rem, 1.5rem + 2.4vw, 3.5rem) · `--fs-h2` clamp(1.85rem, 1.35rem + 1.9vw, 3rem) · `--fs-h3` clamp(1.4rem, 1.2rem + .8vw, 1.875rem) · `--fs-h4` 1.125rem.
Letter-spacing: h1 `-.035em`, h2 `-.03em`, h3 `-.02em`, h4 `-.01em`. Line-height: h1 1.02 (1.05 for `--md`), h2 1.06, h3 1.15.

### Spacing, layout, shape
| Token | Desktop | Breakpoint overrides |
|---|---|---|
| `--gut` | 30px | 20px at ≤767px |
| `--max` | 1488px | |
| `--sec` (section padding) | 130px | 80px at ≤991px, 60px at ≤767px |
| `--head-gap` | 72px | 56px at ≤991px, 40px at ≤767px |
| `--hdr` (header height) | 72px | 64px at ≤1024px |
| `--r`, `--r-s` | **0px** (square corners everywhere) | |
Buttons are the one exception: pill (`border-radius: 999px`), min-height 44px (40px for `--sm`), 20px side padding, `.875rem` / weight 500. Primary is black, turns gold on hover (fill slides in). Focus ring: 2px `--gold`, 3px offset.

### Motion
`--e: cubic-bezier(.16, 1, .3, 1)` (default out) · `--e-io: cubic-bezier(.76, 0, .24, 1)`.
Every animation must respect `prefers-reduced-motion: reduce` (the prototype adds `html.no-motion` and skips GSAP work).

### Breakpoints used
1240, 1180, 1024 (nav collapses to burger), 991, 767, 640, 520. Match these, do not invent new ones.

## Conventions

**Structure**
- One component per prototype block. Page files only compose components and pass content.
- Page copy lives in content collections or `src/data/*.ts`, never hard-coded in components. Site-wide facts (phone, email, address, social, domain) live in `src/config/site.ts` only, with a TODO to replace placeholders. Never write them into pages or components.
- Port the prototype's CSS class names (`.hero`, `.cx`, `.sec`, `.qform`, `.fx`, `.lcheck`, ...) so visual parity is checkable against the prototype. Split `styles.css` into global (`reset`, `tokens`, `type`, `buttons`, `layout`) and per-component styles.

**TypeScript and Astro**
- `strict` TypeScript. Zod schemas in `src/content.config.ts`. No `any`.
- Client scripts are TS modules in `src/scripts/`, one per behavior, imported by the component that needs it. No inline `onsubmit="return false"` style handlers.
- Progressive enhancement: every page must be readable and the forms usable with JS off or GSAP failing. Hide-until-animated states only apply under `html.js`.

**Forms (highest priority)**
- Submission: `POST /api/quote` (JSON response). The server validates, checks the honeypot, rate-limits per IP, enforces the 10 MB total attachment limit and a file-type allowlist, then sends the email through Resend. The client only does friendly inline validation; the server is the authority.
- Hidden fields per form: `form_name`, `page_url`. A honeypot field (`website`, visually hidden, `tabindex=-1`, `autocomplete=off`) catches bots.
- Prefill keys on `/contact/`: `role`, `project_type`, `stage` (matched against `<option>` text or value), repeated `scope` (checkboxes), `product` (appended to scope), `notes` (message).
- Validation: required fields flagged inline with `.is-err` and a message, focus moves to the first invalid field, email regex check. Accessible labels, `aria-live="polite"` on the success panel.
- Success state replaces the form. The prototype shows a JSON dump (`<pre data-captured>`); production must not. Server errors show an inline retry message and the phone number.

**Accessibility**
- Skip link, landmarks, one `h1` per page, visible focus, 44px minimum targets, tab pattern with arrow keys for the roles tabs, `<details>` for FAQs, mega menu closes on Escape.

**SEO**
- Per-page `<title>`, description, canonical (`https://www.thebfsupply.com/...`), Open Graph. Organization JSON-LD on Home, FAQPage JSON-LD generated from the FAQ collection, breadcrumbs on solution pages.
- The prototype ships `noindex, nofollow` on every page. Behind an env flag: `PUBLIC_NOINDEX=true` on staging, unset or `false` at launch. It controls the robots meta tag and `robots.txt`.

**Assets**
- Images: `.webp`, always with `width`/`height`, `loading="lazy"` except the LCP image (`fetchpriority="high"`). Use `astro:assets` where the source is local.
- Video (`hero-aerial`, `hero-servers`, `hero-interior-3d`, `vx-house`, `cta-building`): `muted playsinline`, `preload="none"` until visible, paused when off-screen, never autoplayed under reduced motion.
- OG image: placeholder path `/og-default.jpg` (file not yet created; tracked in the PLAN.md TODO list).

**Workflow**
- Branches: `main` (production) and `bf-branch` (working branch). Work on `bf-branch`, merge to `main` on approval.
- Commits are small and scoped. Do not commit `.env`. Placeholder contact data in the prototype (phone `555`, `quotes@thebfsupply.com`) is to be confirmed by the client before launch.
- Before calling a page done: `astro check`, `astro build`, and a side-by-side visual check against the prototype at 1440, 1024 and 390 widths.
