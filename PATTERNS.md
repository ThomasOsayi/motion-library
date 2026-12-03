# Pattern catalog

The pieces of the replicas that are worth reusing on client sites, one entry per pattern.
Live demos: https://motion-library-swart.vercel.app/sites/<replica>. Find code by the "Where" search string,
not line numbers (they drift). When a pattern is reused for the first time, extract it into
`lib/patterns/<id>.ts(x)` as a self-contained module, point the replica at it, and update "Where" here.

Fields: **Feel** = brand moods it suits. **Cost** = runtime weight (light / medium / heavy GPU).
**Mobile** = what happens on phones. **Needs** = libraries or assets.

## Cursors

| id | Pattern | Feel | Cost | Mobile | Where | Demo |
|---|---|---|---|---|---|---|
| cursor-ink | Ink drop with 6 trailing drops melted by an SVG goo filter, `mix-blend-mode: difference`; swells over links, shrinks on `[data-cursor="small"]`, splashes on click | editorial, personal, artsy, premium | light | hidden (fine pointers only) | `components/sites/osayi/Site.tsx` "cursor: a drop of ink" | osayi |
| cursor-agents | Swarm of labelled colour cursors that fly in, park and type text blocks in | playful SaaS, dev tools, AI products | medium (many DOM nodes) | fewer agents | `components/sites/margin/agents.ts` | margin |

## Backgrounds and heroes

| id | Pattern | Feel | Cost | Mobile | Where | Demo |
|---|---|---|---|---|---|---|
| bg-ink-water | Ink-in-water WebGL sim: curl-noise current, cursor stirs, clicks and timed drops; light = ink in milk, dark = champagne glitter | editorial, beauty, fashion, portfolio, luxury | medium GPU | tap to drop, sim at 0.55 res | `lib/patterns/ink.ts` (`makeInk`) | osayi |
| bg-ink-develop | Same sim over a photo: ink floods an uneven pool and develops the photo like a darkroom print | photography, portrait, about sections | medium GPU | tap to drop | `lib/patterns/ink.ts` with `{ target: img }` | osayi about |
| bg-foam-wipe | Suds cover glossy paint; cursor or a finger swipe wipes them away, the shine sparkles, foam creeps back | car wash, detailing, cleaning, auto, spa | medium GPU | swipe to wipe (vertical still scrolls) | `lib/patterns/ink.ts` with `{ target: img, foam: 0.002, stir: -10, radius: 5, touch: true }` | Majestic Car Wash redesign |
| bg-iridescent | Full-screen domain-warped noise in a pastel palette, leans and swirls toward the cursor | SaaS, AI, creative tools, soft tech | light-medium GPU, half res | idle drift | `components/sites/margin/Iridescence.tsx` | margin |
| bg-carbon | Fixed full-screen texture plate (forged carbon) behind dark luxury content | automotive, watches, high-end goods | light | same | `app/sites/atelier/atelier.css` ".carbon" | atelier |
| hero-3d-film | Real-time Three.js film on one virtual scroll: scenes stitched by white-outs with chromatic aberration, bloom, generated audio | flagship launches, venture studios, games, web3 | heavy GPU | lower DPR, fewer particles | `components/sites/floe/engine.ts` | floe |
| hero-igloo-break | Instanced blocks that lift and rotate near the cursor, light floods out, numbered tags follow | interactive brand moments, product reveals | heavy GPU | static | `engine.ts` `updateIgloo` | floe |
| hero-gate | Intro gate: tagline words blur in as the visitor scrolls, then Accept / Decline | luxury, exclusive, membership | light | same | `components/sites/atelier/Site.tsx` "Intro gate" | atelier |

## Text

| id | Pattern | Feel | Cost | Mobile | Where | Demo |
|---|---|---|---|---|---|---|
| text-role-rotator | Huge two-line title that cycles words with four effects in turn: roll, blur bleed, split slide, code decode | portfolios, agencies, multi-service businesses | light | same | `osayi/Site.tsx` "the title in the middle of the ink" | osayi |
| text-letter-lift | Big letters push away from the cursor like they float | any big display type | light | off | `osayi/Site.tsx` "big letters lift away" | osayi |
| text-roll-hover | Letters roll up to a copy of themselves, staggered per letter | nav links, buttons, any brand | light | n/a | `Roll` in `osayi/Site.tsx` + `.roll` CSS | osayi |
| text-word-fill | Pinned statement fills in word by word with scroll, progress bar under it | mission statements, about intros | light | same | `osayi/Site.tsx` "intro words fill in" | osayi |
| text-copper-sweep | Scrubbed per-character colour sweep (dim, accent, white) | luxury, automotive, dark themes | light (GSAP) | same | `atelier/Site.tsx` `sweepTween` | atelier |
| text-scramble | Glyphs decode into the text left to right | tech, crypto, HUD labels | light | same | `components/sites/floe/Scramble.tsx` | floe |
| text-agent-type | Blocks typed in by cursors with highlighter marks drawn as the caret passes | SaaS, writing tools, AI | medium | simplified | `margin/agents.ts` | margin |

## Scroll sections

| id | Pattern | Feel | Cost | Mobile | Where | Demo |
|---|---|---|---|---|---|---|
| scroll-work-reel | Pinned Three.js project reel: ink blooms over each picture and the next develops underneath, cursor ripples, index bar | portfolios, agencies, case studies | medium GPU | falls back to a filterable card stack | `components/sites/osayi/reel.ts` | osayi |
| scroll-window-reveal | Image grows from a centre box to full screen (resizing overflow box, never clip-path tweens) | automotive, architecture, hospitality | light | same | `atelier/Site.tsx` `makeBox` | atelier |
| scroll-sticky-steps | Sticky media on one side, steps scroll on the other, next image grows from centre | process, how-it-works, services | light | stacked | `atelier/Site.tsx` "STEPS" | atelier |
| scroll-split-services | Full-screen split, sticky media wipes up per service | service businesses, clinics, studios | light | stacked | `atelier/Site.tsx` "SERVICES" | atelier |
| scroll-band | Marquee band that drifts, speeds up with scroll and flips with direction | skills, services, client lists | light | same | `osayi/Site.tsx` "skills band drifts" | osayi |
| scroll-hello-slide | Two halves of a headline slide together as the section enters | about sections | light | same | same block as scroll-band | osayi |
| scroll-panels | Parallax panels with letter-stagger titles | galleries, collections | light | same | `atelier/Site.tsx` "Panels parallax" | atelier |

## Navigation and chrome

| id | Pattern | Feel | Cost | Mobile | Where | Demo |
|---|---|---|---|---|---|---|
| nav-glass-dock | Header scrolls away, a frosted glass "Menu" pill slides in and unfolds the links | any modern brand | light | opens full-screen menu | `osayi/Site.tsx` "folded nav" + `.dock` CSS | osayi |
| nav-fullscreen | Full-screen menu, big numbered links sliding up, focus trap | any | light | same | `osayi/Site.tsx` "full-screen menu" | osayi |
| nav-clip-menu | Clip-path circle menu overlay | luxury, dark sites | light | same | `atelier/Site.tsx` | atelier |
| ui-pill-pour | Pill button: ink pours up from the bottom, label rolls, leans to the cursor | any | light | no lean | `.pill` CSS + "pills, bars" block in `osayi/Site.tsx` | osayi |
| ui-theme-spill | Dark mode switch: knob squash, particle burst, new theme spreads in a circle via View Transitions | personal brands, playful premium | light | same | `osayi/Site.tsx` "dark mode" + `.tgl` CSS | osayi |
| ui-motion-toggle | Motion on/off switch that persists and kills smooth scroll, sims and transitions | accessibility on any heavy site | light | same | `osayi/Site.tsx` "Motion switch" | osayi |
| ui-loader-drops | Loader: orbiting goo drops grow with a big counter, flood the screen, lift away; once per visit | portfolios, launches | light | same | `osayi/Site.tsx` "loading screen" | osayi |
| ui-loader-dots | Dotted progress bar loader for 3D sites | 3D, web3 | light | same | `floe/Site.tsx` ".fl-loader" | floe |
| ui-select-notes | Select text, press Explain, a draggable note writes itself in | docs, education, AI | light | same | `components/sites/margin/Notes.tsx` | margin |
| ui-app-mock | Scaled interactive app mock with a demo cursor | SaaS landing pages | light | scaled | `components/sites/margin/Studio.tsx` | margin |

## Shared rules (from README "Lessons")

- Tween resizing boxes, never clip-path strings.
- Keep heavy GPU filters and `will-change` off full-viewport layers.
- Windows partial-repaint bug: nudge a full-screen layer's opacity every frame during pinned sequences.
- Compile only the opening Three.js scene up front; `compileAsync` the rest.
- Every heavy pattern respects the Motion toggle and `prefers-reduced-motion`, and has a static fallback.
- Verify on real hardware (Thomas's Edge on Windows, 1910x1035) before calling it done.
