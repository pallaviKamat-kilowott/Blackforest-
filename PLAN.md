# PLAN: Blackforest Supply website

Status: **approved. Step 1 (scaffold, tokens, shared layout) done. Step 2 awaiting go-ahead.** See `CLAUDE.md` for context, tokens and conventions.

## 1. Decisions (approved)

| Topic | Decision |
|---|---|
| Form delivery | Hosted on Railway. `@astrojs/node` standalone. `POST /api/quote` validates server-side, sends mail via Resend, returns JSON. Resend key, recipient and from-address in env vars (`.env.example`). Spec/schedule uploads go out as email attachments: 10 MB total limit, file-type allowlist. Honeypot field and basic per-IP rate limiting. |
| Lenis | Keep. |
| Attribution | Removed for now: no UTM, gclid, first-touch or `localStorage` code. Only URL prefill is kept (`?role=` plus the planner hand-off keys). |
| Tracking | `dataLayer` helper and `data-track` removed. No GTM/GA4/analytics yet. One marked `GTM PLACEHOLDER` spot in `BaseLayout.astro` for a later phase. |
| Indexing | `noindex` behind `PUBLIC_NOINDEX`: on for staging, off at launch. |
| Numbering | 05 Data Center Evolution, 06 Operational Construction Support, 07 Prefabricated Modular Solutions. |
| Contact details | One file, `src/config/site.ts`, with a TODO. Not scattered through pages. |
| OG image | Placeholder path `/og-default.jpg`, tracked in the TODO list below. |
| URLs | Clean directory URLs, `/about/`, `trailingSlash: 'always'`. |

## TODO list (before launch)
- [ ] Create the Open Graph image and place it at `public/og-default.jpg` (1200x630).
- [ ] Replace placeholder contact details in `src/config/site.ts` (phone, quotes email, address, LinkedIn URL) with the client's real ones.
- [ ] Set Railway env vars: `RESEND_API_KEY`, `QUOTE_TO_EMAIL`, `QUOTE_FROM_EMAIL`, `PUBLIC_NOINDEX` (true on staging, false at launch). Verify the from-address domain in Resend.
- [ ] Add the GTM snippet at the `GTM PLACEHOLDER` marker in `BaseLayout.astro` when the analytics phase starts.
- [ ] Replace the in-memory rate limiter with a shared store if Railway runs more than one instance.
- [ ] Confirm logo marks (`bf-mark*.png`) and image/video rights with iGrow.

## 2. Folder structure

```
Blackforest/
├─ CLAUDE.md
├─ PLAN.md
├─ astro.config.mjs            # @astrojs/node standalone, site, trailingSlash:'always'
├─ tsconfig.json               # extends astro/tsconfigs/strict
├─ package.json
├─ .env.example                # RESEND_API_KEY, QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL, PUBLIC_NOINDEX, PUBLIC_SITE_URL
├─ public/
│  ├─ fonts/                   # geist-sans-latin-{400,500,600}-normal.woff2, geist-mono-latin-400-normal.woff2, google-sans-flex-latin.woff2
│  ├─ video/                   # hero-aerial, hero-servers, hero-interior-3d, vx-house, cta-building (.mp4)
│  ├─ favicon.png
│  ├─ og-default.jpg           # needs creating
│  └─ robots.txt               # generated per PUBLIC_NOINDEX
└─ src/
   ├─ content.config.ts        # collection schemas (section 3)
   ├─ content/
   │  ├─ solutions/            # 7 files: exterior-architectural-systems.md ... prefabricated-modular-solutions.md
   │  └─ faqs/
   │     └─ faqs.yaml          # all FAQs, scoped by `scope`
   ├─ config/
   │  └─ site.ts               # name, phone, email, address, social, domain (TODO: replace placeholders)
   ├─ data/
   │  ├─ nav.ts                # main nav + mega-menu groups + footer columns
   │  ├─ home.ts               # hero slides, why-us, how-we-work steps, services copy, marquee
   │  ├─ roles.ts              # 4 role tabs (label, tagline, headline, ticks, image, contact ?role value)
   │  ├─ planner.ts            # option lists + labels for the project planner
   │  ├─ lead-time.ts          # sample gantt rows + form options
   │  └─ form-options.ts       # project types, stages, roles, needed-by options (single source for all forms)
   ├─ assets/img/              # all .webp (bf-*.webp, hero-crane, plans, role-*, site-crew, steel-frame, step-*), bf-mark*.png
   ├─ styles/
   │  ├─ tokens.css            # custom properties from CLAUDE.md
   │  ├─ fonts.css
   │  ├─ reset.css
   │  ├─ base.css              # type, .wrap, .sec variants, buttons, links, eyebrow
   │  └─ global.css            # imports the above
   ├─ layouts/
   │  └─ BaseLayout.astro      # <head>, SEO, header, footer, scripts
   ├─ components/
   │  ├─ layout/    Header, MegaMenu, MobileMenu, MobileBar, Footer, Breadcrumbs, SEO, SkipLink
   │  ├─ ui/        Button, TextLink, Eyebrow, SectionHead, Icon, Reveal
   │  ├─ home/      Hero, SolutionsCarousel, ServicesPanels, ScrollZoomVideo, WhyBlackforest, HowWeWork, Roles, Planner, LeadTimeCheck, GanttSample, ClosingCTA, Marquee
   │  ├─ solution/  SolutionHero, SystemsList, WhySource, RelatedSolutions
   │  ├─ forms/     QuoteForm, FormStep, ScopeChips, FileInput, SuccessPanel
   │  ├─ faq/       FaqList, FaqJsonLd
   │  └─ contact/   ConsultSlots, ContactDetails
   ├─ scripts/
   │  ├─ motion.ts             # reduced-motion flag, gsap setup, shared helpers
   │  ├─ smooth-scroll.ts      # Lenis <-> ScrollTrigger
   │  ├─ header.ts             # hide on scroll down, scrolled state
   │  ├─ mega-menu.ts          # hover/focus, feature card swap, Escape
   │  ├─ mobile-menu.ts
   │  ├─ split-text.ts         # [data-split] headline word reveal
   │  ├─ reveal.ts             # IntersectionObserver [data-reveal]/[data-stagger]
   │  ├─ hero.ts               # video crossfade, progress bars, parallax
   │  ├─ carousel.ts           # drag/arrow scroller + progress bar
   │  ├─ scroll-zoom.ts        # pinned clip-path video
   │  ├─ how-we-work.ts        # stage fill on scroll
   │  ├─ tabs.ts               # roles tabs, arrow-key nav
   │  ├─ faq.ts                # smooth <details> height
   │  ├─ planner.ts            # scoring + live match + contact URL builder
   │  ├─ quote-form.ts         # steps, validation, prefill, submit
   │  ├─ consult-slots.ts      # next 3 weekdays, 9:00 / 1:30 ET
   │  └─ media.ts              # play/pause videos by visibility
   └─ pages/
      ├─ index.astro
      ├─ [slug].astro          # 7 solution pages via getStaticPaths
      ├─ about.astro
      ├─ contact.astro
      ├─ api/quote.ts          # POST, prerender=false: validate, honeypot, rate limit, Resend
      ├─ privacy.astro
      └─ 404.astro
```

## 3. Content collection schemas (`src/content.config.ts`, Zod)

### `solutions` (glob loader over `src/content/solutions/*.md`)
One file per solution page. Body markdown is optional intro copy; the structured parts live in frontmatter.

```ts
const solutions = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/solutions' }),
  schema: ({ image }) => z.object({
    title: z.string(),                       // "Exterior Architectural Systems"
    number: z.number().int().min(1).max(7),  // 01..07, drives order and the "01" eyebrow
    kind: z.enum(['group', 'service']),      // group = building system, service = service
    seo: z.object({ title: z.string(), description: z.string() }),
    hero: z.object({
      headline: z.string(),
      lede: z.string(),
      image: image(), imageAlt: z.string(),
    }),
    card: z.object({                         // used by carousel, services, related, mega menu
      summary: z.string(),                   // one-liner
      cta: z.string(),                       // "Explore facades, panels, louvers"
      image: image(), imageAlt: z.string(),
    }),
    included: z.object({                     // "What's included"
      lede: z.string(),
      items: z.array(z.object({ title: z.string(), description: z.string() })).min(1),
    }),
    why: z.object({                          // "Why source it through Blackforest"
      lede: z.string().optional(),
      points: z.array(z.object({ title: z.string(), description: z.string() })).min(1),
    }),
    quote: z.object({
      heading: z.string(),                   // "Get pricing and confirmed lead times for ..."
      formName: z.string(),                  // "Exterior Architectural Systems quote"
      scopeValue: z.string(),                // value pre-ticked in the form chips
    }),
    related: z.array(reference('solutions')).length(3),
    planner: z.object({                      // replaces the prototype's inline window.BF_PLANNER
      need: z.array(z.enum(['exterior','envelope','interior','technology','retrofit','jobsite','prefab'])),
      stage: z.array(z.enum(['precon','procure','build','day2'])),
      type: z.array(z.enum(['datacenter','commercial','healthcare','industrial'])),
    }),
    megaMenu: z.object({ kicker: z.string(), text: z.string() }),  // feature card in the mega menu
  }),
});
```
The planner `need` enum is only partly confirmed from the prototype (`exterior`, `envelope`, `technology` seen); the final list is taken from the planner's step 3 options in step 5.

### `faqs` (file loader over `src/content/faqs/faqs.yaml`)
```ts
const faqs = defineCollection({
  loader: file('./src/content/faqs/faqs.yaml'),
  schema: z.object({
    id: z.string(),
    question: z.string(),
    answer: z.string(),                           // plain text or light inline markdown, no block HTML
    scope: z.array(z.union([z.literal('home'), reference('solutions')])).min(1),
    order: z.number().default(0),
  }),
});
```
The FAQ list for a page is `scope` contains `home` (home page) or contains that solution's id (solution pages). `FaqJsonLd` builds the `FAQPage` schema from the same entries, so the visible text and structured data cannot drift.

Not collections (small, single-instance, typed in `src/data/`): home page blocks, roles, planner options, lead-time sample, nav, site facts. Promote to a collection only if the client later needs many editable entries.

## 4. Component list

**Layout**
- `BaseLayout`: head, SEO, skip link, header, `<slot/>`, footer, global script entry.
- `SEO`: title, description, canonical, OG, `noindex` flag, JSON-LD slot.
- `Header` (+ `MegaMenu`, `MobileMenu`, `MobileBar`): logo, nav, mega menu with feature card, phone, "Request a quote" CTA, sticky bottom bar on mobile after scroll.
- `Footer`: brand, three link columns, contact, back-to-top.
- `Breadcrumbs`.

**UI primitives**: `Button` (primary / line / light / glass, sm), `TextLink`, `Eyebrow`, `SectionHead` (left / centered, with lede), `Icon` (arrow, tick, upload, ...), `Reveal` wrapper for `data-reveal` / `data-stagger`.

**Home sections**: `Hero` (4 video slides, rotating headline, progress), `SolutionsCarousel` (4 building system groups), `ServicesPanels` (3 expanding panels), `ScrollZoomVideo`, `WhyBlackforest`, `HowWeWork` (scroll-lit steps on black), `Roles` (4 tabs, each links to `/contact/?role=...`), `Planner` (3 steps + live match + hand-off link), `LeadTimeCheck` (`GanttSample` + mini form), `Marquee`, `ClosingCTA` (video + drift).

**Solution page**: `SolutionHero`, `SystemsList`, `WhySource`, `FaqList`, `QuoteSection` (side steps + `QuoteForm`), `RelatedSolutions`, `ClosingCTA`.

**Forms**
- `QuoteForm` props: `formName`, `presetScope?`, `variant: 'full' | 'mini'`, `steps`. 3-step full form: Project (scope chips, project type, ZIP) → Timing (stage, needed-by, notes, file upload) → Contact (name, company, email, phone, role). Mini variant is the lead-time check: project type, needed-by, email, optional file.
- Helpers: `ScopeChips`, `FormStep`, `FileInput` (drag state, file count label), `HiddenAttribution`, `SuccessPanel`.
- `quote-form.ts` owns step navigation, validation, prefill, submit, success swap.

**Contact page**: `ConsultSlots` (book a 20-minute call; picking a slot writes to the message and scrolls to the form), `ContactDetails` (phone, email, address).

**About / Privacy**: `DetailHero` plus content sections (About: story, values, where we work; Privacy: prose).

## 5. Build order

Each step ends with a build that passes and a visual check against the prototype. Nothing past step 1 starts until you approve this plan.

1. **Scaffold and assets.** Astro + TS strict, GSAP, `astro check`, env example, `bf-branch`. Download fonts, images, videos from the prototype. Tokens, fonts, reset, base CSS.
2. **Layout shell.** `BaseLayout`, SEO, header with mega menu and mobile menu, footer, skip link. `site.ts` and `nav.ts`. Header/scroll behavior.
3. **Form system first** (the conversion core). `form-options.ts`, `QuoteForm` full and mini, validation, URL prefill, file input, success panel, `/api/quote` (validation, honeypot, rate limit, Resend, attachments). Exercise it on a temporary test page.
4. **Contact page.** Role-prefilled flow end to end (`?role=`, `?scope=`, `project_type`, `stage`, `product`, `notes`), `ConsultSlots`, contact details.
5. **Content collections.** `content.config.ts`, extract all 7 solution pages and the FAQs from the prototype into `src/content/`. Validate the schema builds.
6. **Solution pages.** `[slug].astro` with hero, systems, why, FAQ (+ JSON-LD), quote section, related, closing CTA. Check all 7.
7. **Home, part 1.** Hero, solutions carousel, services panels, scroll-zoom video, why, how-we-work. GSAP/ScrollTrigger modules plus reduced-motion paths.
8. **Home, part 2 (conversion).** Roles tabs (links into the Contact flow), Planner and its scoring/hand-off, **LeadTimeCheck with the gantt sample**, home FAQ, closing CTA.
9. **About and Privacy.**
10. **Polish.** Responsive pass at 1440 / 1024 / 390 and the listed breakpoints, keyboard and screen-reader pass, reduced-motion pass, performance (image sizes, video loading, font preload), `noindex` flag, `sitemap`, 404.
11. **Verification.** `astro check` and `astro build`; grep the output to confirm no `dataLayer`, `gtag`, `googletagmanager`, `analytics`, or third-party script/host (the empty `GTM PLACEHOLDER` comment is the only allowed match); link check across the 11 pages; test every form path and every prefill combination.

## 6. Risks to watch
- **Form delivery** needs Resend credentials and a verified sending domain, which the repo cannot provide. Build and test with a stubbed send in dev.
- **Pinned scroll-zoom video** (ScrollTrigger pin) is the likeliest source of layout jank on mobile and with Lenis; test early in step 7.
- **Autoplaying video weight**: five MP4s. Load lazily, check file sizes when downloaded, and consider poster images.
- **Prototype leftovers** to strip: `dataLayer`/`track`, `data-track`, the "Prototype note" and JSON dump on success, inline `BF_PLANNER` script, `noindex`.
