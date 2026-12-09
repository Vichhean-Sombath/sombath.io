# Portfolio — Implementation Plan & Session Log

Personal portfolio site. This file is the plan for discussion AND the running log of
decisions and build steps (same convention as the Phkay plan.md).

Status: IMPLEMENTED v1 (2026-12-07) — app scaffolded at D:\Portfolio and the
"Black Technical Blueprint" design built and verified (see §11). Remaining work:
real content, GitHub username wiring, hosting choice (§11 "Next up").

## 1. Goal

A personal portfolio: who I am, selected work with real case studies, how to reach me.
Fast, SEO-friendly (SSR), easy to update, sharp on mobile and desktop.

## 2. Stack (chosen)

- TanStack Start — React meta-framework on Vite: SSR, file-based type-safe routing (TanStack Router).
- shadcn/ui — components live as source code in src/components/ui; Tailwind CSS v4 underneath.
- Base UI — the primitive layer (@base-ui/react 1.9). Base UI is shadcn's default since
  July 2026, stable (1.6+), built by the original Radix team. Radix remains fully supported, but
  Base UI is where all new work goes — matches the "Base UI via shadcn" intent.
- TypeScript. Design defaults pinned by preset bK0ztykPI (§3).

Why this stack: type-safe routes make /work/$slug case-study pages cheap and safe; we own the
component source (nothing blocks customization); SSR keeps the site indexable and instant.

## 3. Preset bK0ztykPI — decoded

Verbatim output of `npx shadcn@latest preset decode bK0ztykPI`:

    code         bK0ztykPI
    version      b
    style        rhea        <- one of shadcn's 8 component styles
    baseColor    neutral
    theme        neutral
    chartColor   neutral
    iconLibrary  tabler
    font         geist       <- body font
    fontHeading  inter       <- heading font
    radius       medium
    menuAccent   bold
    menuColor    default

Tweakable visually any time: `npx shadcn@latest preset open bK0ztykPI`
(opens https://ui.shadcn.com/create?preset=bK0ztykPI — change style/colors/fonts there and it
emits a new code, if we ever want a different look before scaffolding).

## 4. Verified environment (2026-12-07)

- Windows 11, git-bash shell. D:\Portfolio existed empty; today it gained only
  .claude\skills\shadcn\ and skills-lock.json (§5 step 1).
- Git: one repo at D:\ root, branch master, everything untracked (Draft/, phkay-platform/, ...).
  The scaffold created a dedicated repo at D:\Portfolio\.git (nested; nothing committed).
- Toolchain: Node v26.13.1, npm 11.20.0, pnpm 12.15.0, bun 1.4.2 — all present, no version issues.

## 5. Setup steps (from the shadcn prompt)

### Step 1 — shadcn agent skill. DONE (2026-12-07)

    npx skills add shadcn/ui

Installed to D:\Portfolio\.claude\skills\shadcn\ (SKILL.md plus cli.md, customization.md,
design-system.md, design-system-page.md, mcp.md, registry.md) and skills-lock.json at the
project root. The skills CLI auto-detected hermes-agent and ran non-interactively
(command actually used: npx skills add shadcn/ui -s shadcn -a claude-code --copy -y).

What it gives the build: project-aware component work — reads components.json via
`shadcn info --json`, composition rules (FieldGroup+Field for forms, Base UI `render` prop
instead of Radix `asChild`, semantic color tokens, gap-* not space-y-*, icons via data-icon,
no manual z-index on overlays), plus the full CLI reference (add/search/view/docs/diff/info/build).

Note: skills.sh security review flags this skill MEDIUM on Snyk because it contains
shell-command directives — expected for an official CLI skill; Gen and Socket report
Safe / 0 alerts. The skill activates once components.json exists (after Step 2).

### Step 2 — scaffold the app. DONE (2026-12-07) — see §11 for the log.

    npx shadcn@latest init --preset bK0ztykPI --template start

Relevant init flags (verbatim from `shadcn init --help`):

    -t, --template <template>   next, start, vite, react-router, laravel, astro
    -b, --base <base>          base, radix, aria, ui-sdk   (primitive library)
    -n, --name <name>          the name for the new project (creates the folder;
                                docs pattern: init --template start --name my-app, then cd my-app)
    -p, --preset [name]
    --monorepo / --no-monorepo (skips the monorepo prompt)
    -c, --cwd <cwd>   -y, --yes (default: true)   -s, --silent
    --rtl / --no-rtl  --pointer / --no-pointer  --css-variables (default: true)

What it does: scaffolds a complete TanStack Start app (Vite, TypeScript, Tailwind v4,
@/* import alias, file-based routes in src/routes), writes components.json, installs the
preset's "rhea" component set into src/components/ui, wires fonts, neutral
palette, tabler icons.

After init, verify the primitive layer is Base UI: run `npx shadcn@latest info` and confirm
base = base. If not, re-run init with explicit --base base (at that point the scaffold is
still fresh, nothing is lost).

### Step 3 — dev check

    npm run dev   (or pnpm dev / bun dev)

Open the printed localhost URL in a real browser; confirm the scaffolded index route renders
and the console is clean. Baseline screenshot. Record the result here.

### Step 4 — add components as pages need them

    npx shadcn@latest add card button badge separator sheet tooltip field group avatar skeleton ...

Per the skill's rules: check `shadcn search` before writing custom UI, compose existing
components, use built-in variants and semantic tokens.

## 6. Proposed site structure (v1 — for discussion) [Q3]

Routes (TanStack Router, file-based, in src/routes):

    /            hero, 3-4 featured projects, short about, contact CTA
    /work        all projects
    /work/$slug  case study (typed params, content-driven)
    /about       bio, experience, stack, resume download
    (default 404; /writing or /lab can come later)

Content model — typed TS files, no CMS in v1:

    src/content/site.ts       name, role, tagline, email, socials
    src/content/projects.ts   slug, title, tagline, year, role, stack[],
                              links (repo/live), cover, case-study blocks

Single source of truth; MDX or a CMS only if case studies outgrow TS blocks.

Site components to build: SiteHeader (sticky, mobile sheet menu), SiteFooter,
SectionHeading, ProjectCard, ThemeToggle, case-study prose blocks.

## 7. Theming & motion

- Dark mode [Q4]: recommend dark-default + toggle (shadcn semantic tokens make it cheap;
  needs a small no-flash script).
- Fonts: geist (body) + inter (headings) per preset; heading font swappable once
  branding is decided [Q5].
- Motion: Base UI ships component transitions — start subtle. Richer effects (GSAP-style
  scroll/pins like the Phkay landing) as a later enhancement pass [Q5].

## 8. Phases

    P0  setup (§5 steps 2-4)      — verified in a real browser
    P1  content model + routes with placeholder content
        — every route renders, typecheck clean
    P2  real components + real content
        — per-request visual verification loop (usual process)
    P3  polish — per-route head/SEO, OG image, favicon, responsive + a11y pass
    P4  deploy [Q7] — Vercel is first-class for TanStack Start SSR;
        Netlify/Cloudflare also supported

## 9. Open questions

[Q1] App root: directly in D:\Portfolio (option A, recommended) or a subfolder (option B)?
     And the project/app name for --name?
[Q2] Package manager: npm (recommended — zero setup, matches npx flow) or pnpm (installed, faster)?
[Q3] Route scope OK? (/work/$slug + /about; anything else in v1?)
[Q4] Dark mode: dark-default + toggle (recommended), light-default, or dark-only?
[Q5] Design direction + branding: references to match (your usual exact-fidelity process),
     name/logo to use, accent colors (reuse Phkay palette #ff9360/#f7b7cc or neutral-only),
     motion level.
[Q6] Featured projects: which ones, with links/screenshots/story per project?
[Q7] Hosting: Vercel (recommended) / Netlify / Cloudflare / other; custom domain?
[Q8] Git: leave files untracked under the D:\ repo, or init a dedicated repo in the app folder?

(Resolutions are recorded in §11 — the design brief answered Q3-Q6; Q1/Q2/Q8 were
implemented with the recommended defaults; Q7 remains open.)

## 10. Decisions log

2026-12-07  Stack: TanStack Start + shadcn/ui on Base UI, preset bK0ztykPI
             (rhea / neutral / tabler icons / geist+inter / medium radius).
2026-12-07  shadcn agent skill installed (§5 step 1). No scaffold yet — plan first.
2026-12-07  Design brief received: Black Technical Blueprint + Swiss Grid, single-page,
             dark monochrome, Space Grotesk/Inter/JetBrains Mono, sections 01-07 + nav,
             placeholder content only (no invented personal data).
2026-12-07  Scaffolded (temp-dir + move because D:\Portfolio was handle-locked) and
             implemented the full design; verified in real browser. See §11.

---

## 11. Build log — 2026-12-07 (design implementation session)

Brief: "Black Technical Blueprint + Swiss Grid Layout" portfolio, NarakCODE reference.
The live reference https://narakcode.dev was measured directly in a browser (grid
mechanics: max-w-1440 shell + screen-line borders; panel headers with mono labels;
heatmap = SVG rects with data-level 0-4 → muted-foreground at 5/20/40/60/80%;
timeline = 1px ::before line at left-3) and combined with the written spec — the spec
was followed exactly where it overrides the reference (fonts, section order, palette).

### Done
- Scaffold: npx shadcn@latest init --preset bK0ztykPI --template start --no-monorepo
  (init REFUSES an existing destination dir, and D:\Portfolio was locked by an external
  handle — VS Code/Explorer — so: scaffold into sibling temp dir, move contents in,
  restore plan.md/.claude/skills-lock.json). Verified `shadcn info`: style base-rhea,
  base = Base UI (@base-ui/react 1.9.0), iconLibrary tabler, css src/styles.css.
  package.json renamed to "portfolio".
- Components added: badge (+ custom "tech" variant for stack tags), drawer, separator,
  empty (button shipped with scaffold).
- Theme (src/styles.css): dark-only monochrome per spec — bg #080808, bg-2 #0D0D0D,
  surface #111111, grid #202020 (token --color-grid), borders #292929, text #F5F5F5 /
  #929292 / #666 (token --color-dim), radius 2px. Fonts swapped to Space Grotesk
  (headings) / Inter (body) / JetBrains Mono (labels) via @fontsource-variable packages.
  Utilities: .label-mono(-xs), .dim-rule, .scroll-fade-x, .no-scrollbar.
- Layout: single page / — 1440px shell with border-x, BlueprintGrid overlay (12 columns
  desktop / 8 tablet / 4 mobile, 1px #202020 guides), sections 01-08 in exact spec order
  (Profile hero, About, Social, GitHub Contributions, Experience timeline, Projects
  2-col grid, Education, Contact footer) with numbered mono labels, crosshair marks,
  dimension lines, hero meta grid, reserved 3D space with wireframe SVG.
- Nav: sticky header (near-black, thin bottom border), initials logo, active-section
  tracking (IntersectionObserver), smooth scrolling + scroll-mt-16, Base UI Drawer
  (swipeDirection="right") for mobile, resume download button.
- Content: src/content/{site,projects,experience,education}.ts — ALL values are
  clearly-marked placeholders (TODO comments); nothing personal was invented.
  GitHub heatmap (src/components/site/contributions-section.tsx) renders an explicit
  "not configured" state until githubUsername + a real data source are wired
  (interface in src/lib/contributions.ts). public/resume.pdf = generated placeholder PDF.
- Motion: scroll reveals via Reveal (IntersectionObserver) — disabled under
  prefers-reduced-motion; content visible by default (SSR/no-JS safe).

### Verified (real browser, dev server on :3000)
- No runtime errors (window.__errs sniffer), no Vite overlay; `tsc --noEmit` clean;
  eslint clean; production `vite build` passes (client + SSR; devtools auto-stripped).
- Viewports: 1440 → 12 grid guides, 768 → 8, 390 → 4; horizontal overflow = 0 at all
  three widths; desktop nav ↔ mobile menu button swap correctly.
- Fonts confirmed loaded: Space Grotesk Variable, Inter Variable, JetBrains Mono
  Variable. Body background exactly rgb(8,8,8).
- Interactions: mobile drawer opens (numbered section links), closes on link click and
  scrolls to target (scroll-mt honored); desktop active-nav updates on scroll
  ("Experience" active after scrolling to it); /resume.pdf served as application/pdf.
- Title: "Rezio — Platform Engineer" via route head — NOTE: head must return
  { meta: [{ title }] }; the { title } shorthand does NOT render a <title> in this
  TanStack Start version.

### Open questions — status
[Q1] RESOLVED — app at D:\Portfolio root (scaffolded via temp dir).
[Q2] RESOLVED — npm.
[Q3] RESOLVED — single-page with anchor sections (per the brief; /work/$slug can come later).
[Q4] RESOLVED — dark-only, no toggle (brief is monochrome dark).
[Q5] RESOLVED — design = the blueprint brief + live narakcode.dev measurements;
     fonts Space Grotesk/Inter/JetBrains Mono per brief.
[Q6] PARTIAL — 4 clearly-marked placeholder projects; awaiting your real list.
[Q7] OPEN — hosting (recommend Vercel when ready to deploy).
[Q8] RESOLVED (default) — template created a dedicated repo at D:\Portfolio\.git;
     nothing committed yet; the first commit is yours.

### Next up (when you are)
1. Replace placeholder content in src/content/ (name, bio, socials, projects,
   experience, education) — every field is TODO-marked.
2. Set githubUsername in src/content/site.ts and wire a real source in
   src/lib/contributions.ts (GitHub GraphQL + token, or a self-hosted endpoint).
3. Replace public/resume.pdf with the real file; swap the hero portrait placeholder
   for a real photo.
4. Pick hosting (Vercel/Netlify/Cloudflare) + domain — §8 P4.
5. Optional later: hero interactive 3D visual (space is reserved), OG image, favicon
   branding, richer motion passes.

### Iterations
2026-12-07  User: "40% padding of body, not this full screen shows" → the blueprint
            frame is now a centered document: outer wrapper md:px-[10%] xl:px-[20%]
            with a max-w-[2400px] cap on ultra-wide. Content = 60% of viewport on
            desktop (xl+), 80% on tablet (md+), full width on mobile. Border-x frame,
            grid guides, sticky header and footer all follow the document width.
            Verified at 1920/1440/1280/1000/390: padding per side 389/293/261/106/0 px,
            visible guides 12/12/12/8/4, horizontal overflow 0 at every width.
2026-12-07  User: "grid of every section reaches full width" → sheet is full-width
            again (max-w-[2400px], rails at the page edges, BlueprintGrid spans the
            page) and content sits in a centered .sheet-column (md:max-w-[80%],
            xl:max-w-[60%]). Section rules/labels still full-bleed at this point.
2026-12-07  User: circular portrait; remove "SPACE RESERVED — INTERACTIVE VISUAL"
            and the "01 / PROFILE" label; no per-section grid style, only the one
            grid wrapping the container. Done: portrait = circle (rounded-full +
            overflow-hidden); all numbered section labels (01-08), header rules,
            section border-t lines, section crosshairs and the footer label row
            removed; SectionPanel simplified to heading + content (id/title/
            children); drawer nav numbers dropped; hero keeps its internal column
            dividers; BlueprintGrid overlay + sheet rails are the single wrapping
            grid. Verified @1920: all removed labels absent, headings kept,
            portrait radius full-circle, #about border-top 0px, 12 guides, all 8
            sections span the full page width (1903px), overflow 0, no console
            errors; mobile 390 clean with working drawer.
2026-12-07  User: "Fetch the github contribute from https://github.com/Vichhean-Sombath"
            → contributions are LIVE: getContributions() fetches GitHub's public
            calendar server-side (route loader → SSR), parses the <td data-date/
            data-level> grid (position from id="contribution-day-component-{row}-{col}"),
            per-day counts from <tool-tip> text, total from the heading — no token;
            1h in-memory cache. githubUsername = Vichhean-Sombath; GitHub social link
            updated. Heatmap upgraded: month labels, humanized range ("7 Dec 2025 —
            7 Dec 2026 / SOURCE: GITHUB"), null-safe week cells. NOTE: git-bash curl
            returns EMPTY bodies from github.com on this machine — probe HTTP with
            node fetch, not curl. Verified: 366 day cells, all 5 intensity levels,
            "375 contributions", 12 month labels, live profile link, 0 errors.
            User filled site.ts with real personal data (name/company/location/email/
            phone) — restored the `as string | null` casts they dropped (lint).
2026-12-07  User: remove "FIG. 02 / SCALE 1:1 / 3D / RESERVED" labels completely,
            name on one line, no square wrapper around the profile → done: 3D frame
            corner labels removed; h1 got whitespace-nowrap (verified single line,
            522px @1920); the 4 registration crosshairs around the circular portrait
            removed (circle intact; the 3D frame keeps its crosshairs). Gates clean,
            0 overflow, 0 console errors.
2026-12-07  User: "clean the object under my name at the right side" + remove
            "FIG. 01 / PORTRAIT / PLACEHOLDER" → the reserved 3D wireframe column
            removed entirely; DimLine FIG. 01 + portrait caption removed; hero
            rebalanced (portrait col 3 / identity col 9); Crosshair + DimLine
            imports dropped from hero.
2026-12-07  User: "remove every line in the background, just use a rectangle shape
            to wrap every section" → BlueprintGrid overlay AND page-edge rails
            removed from the shell (blueprint-grid.tsx remains on disk, unused);
            every section (hero + the 6 SectionPanels + footer contact) now sits
            in a border-only rectangle (#292929, px-4/py-8, md:px-8/py-12) inside
            the centered 60% sheet column; hero internal column dividers removed
            (clean box: circle + identity). Verified: 8/8 sections rectangle-
            wrapped at 1143px @1920, grid overlay gone, shell side borders 0px,
            live heatmap intact (366 cells), name on one line, overflow 0 at
            1920 and 390, no console errors.
2026-12-07  User: "make the line in every corner of the container border connect
            with each other also to the end of body width" → new .sheet-rect
            class: each section rectangle keeps its 1px #292929 border and its
            top/bottom border lines continue through the corners across the
            full viewport (pseudos: left/right calc(50% - 50vw), top/bottom
            -1px so the rule overlays the border exactly — one continuous line
            from body edge to body edge). html got overflow-x: clip so the
            100vw overshoot (scrollbar width) can never create a horizontal
            scrollbar; clip does not break position: sticky. Verified: 8/8
            rectangles wired, ::before left -389.5px / width 1920px / 1px
            rgb(41,41,41) @1920, sticky header still pins at top, heatmap
            intact, no console errors, no horizontal scrollbar.
2026-12-07  User: "white dot running on those lines infinitely, meteor-like" →
            .rect-dot pulse added to every section rectangle (16 dots: top and
            bottom line of each of the 8 rectangles). 4px white dot with soft
            glow + 56px fading tail; top lines run left→right, bottom lines
            right→left; 12s loop across the full body width with opacity
            fade-in/out at the edges; 4 staggered phases (0/-3/-6/-9s) so the
            pulses spread organically; transform-only animation (compositor);
            display:none under prefers-reduced-motion. ALSO: user removed
            site.intro from src/content/site.ts mid-session → hero intro
            paragraph dropped and the meta description now uses the first
            biography line. Verified in browser: 16 dots, both keyframes,
            infinite iteration, tail 56px gradient, motion proven by sampling
            transform twice 0.8s apart (±132.8px, forward dots rightward,
            reverse dots leftward, opacity 1 mid-run), no console errors.
            Gates: typecheck/lint/prettier clean.
2026-12-07  User: "connect bottom section to top section too; dots separate to
            2-3 turning at corners to run everywhere, not on facing sides;
            tails should blink like dust" → serpentine pulse system:
            - Vertical 1px #292929 connectors on the LEFT edge only, joining
              each frame's bottom line to the next frame's top line
              (main > section + section::before + footer#contact::before;
              --frame-pad 24px/40px rhythm, left 0/10%/20% per breakpoint).
              One side only → never a pair of verticals facing each other.
            - The 16 per-line CSS meteors removed; new line-pulse.tsx renders
              3 JS-driven pulses traversing the whole frame network
              top → right edge → bottom → left connector, turning at every
              corner (path measured from the live DOM; re-measured on resize
              and every 2.5s; rAF at 240px/s; fade in/out at both path ends).
            - Tails are twinkling dust: segmented repeating-gradient particles
              masked to fade at the tip + pulse-twinkle 0.8s opacity blink.
            - LESSON: a --frame-pad override inside @layer components lost to
              the unlayered :root base (layered styles lose to unlayered) —
              the override now lives in an unlayered media query at the end
              of styles.css.
            - Verified: connector 1×80px, top -40px, left 381px == rect left
              edge 381px; motion proven by 3 transform samples ~1.5s apart —
              dots observed turning corners (rotate 0 → π/2 with x pinned to
              the right edge; π/2 → π onto the bottom line), three dots in
              three different page regions, opacity 1, ~244px/s, twinkle
              0.8s, no console errors; typecheck/lint clean.
2026-12-07  User: "that's not a real meteor; not only one; more like earlier, but
            at corners separate into 3, one per line" → full rewrite of
            line-pulse.tsx as a splitting meteor system:
            - Tail restored to the earlier smooth gradient (64×1px
              linear-gradient; segmented dust + twinkle animation removed);
              bright 5px glowing head kept.
            - Graph model built from the live frames: full-width top/bottom
              lines (junctions at the frame corners), per-frame right edges,
              and the continuous left rail; every crossing = junction node,
              junction-to-junction stretch = edge.
            - Meteors run along edges (~300px/s ± variance); on reaching a
              corner they SEPARATE into one meteor per other line at that
              junction (no U-turns → 3 children at the main crossings);
              children inherit 75% of the parent's remaining life (min 500px)
              so bursts decay naturally.
            - Pool of 18 elements (hard cap); spawner keeps ≥4 alive
              (1 per 1.1s); life 2400-4200px with 120px fade-in / 280px
              fade-out; graph rebuilt on resize + every 2.5s via signature
              comparison (no periodic resets).
            - Verified live: smooth tail (64×1px, animation none), 7 active
              meteors at one sample → 15 at the next (split cascade), all
              four travel directions live (0, π, ±π/2 rad), mix of fresh and
              fading opacities, pool 18, no console errors; gates clean.
2026-12-07  User: "The connection between section lost at the right side" →
            the inter-section connectors existed only on the left (::before);
            added the mirrored right-side connectors (section/footer ::after,
            right 0/10%/20% per breakpoint) and the right-rail edges to the
            meteor graph so both rails are continuous borders+connectors.
            Verified: right connector 1×80px at right 381px == frame right
            edge (viewport 1905, rect right 1524); 7 left + 7 right
            connectors; caught 3 meteors running the right rail at once
            (x=1524, two descending rotate +π/2, one ascending -π/2 — a
            direction only corner-splits produce); gates clean, no errors.
