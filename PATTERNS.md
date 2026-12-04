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
| hero-phone-in-photo | A live app screen mapped onto the phone in a still photo with a projective matrix3d, plus a CSS phone body, shadow and glass; stacks under the copy when they would collide | apps, SaaS, marketplaces, any product with a phone UI | light | photo fills the top, phone zoomed in | `lib/patterns/quad.ts` + `components/sites/homeroom/Site.tsx` "hero: photo, phone in the photo" | homeroom |
| hero-scroll-defocus | Pre-blurred copies of the hero photo fade in as the hero scrolls away, the device blurs with it | any photo hero | light | same | `homeroom/Site.tsx` `defocus` | homeroom |
| bg-organic-dissolve | WebGL dissolve between colours or images with an fbm-noise front along a direction, driven by scroll | home, lifestyle, food, editorial | light GPU, renders only on change | same | `lib/patterns/dissolve.ts` (`makeDissolve`) | homeroom catalog |
| hero-scroll-film | Pinned hero: a canvas film scrubbed by scroll (frame sequence or photos that push in and crossfade), hook for drawn overlays, next section covers it at half speed | B2B, logistics, industrial, automotive, any product story | light (one 2D canvas, redraws on change, DPR cap 1.5) | same, cover-fitted | `lib/patterns/scroll-film.ts` | dockline |
| hero-arch-reveal | Deep-colour curtain with an arch-shaped window that rises and grows until the hero photo fills the screen (resized box, never clip-path tweens) | real estate, hotels, villas, spas, weddings, quiet luxury | light (one box resized per frame) | same, starts 40 to 50vw wide | `lib/patterns/arch-reveal.ts` | velaro |
| hero-gate | Intro gate: tagline words blur in as the visitor scrolls, then Accept / Decline | luxury, exclusive, membership | light | same | `components/sites/atelier/Site.tsx` "Intro gate" | atelier |
| hero-layer-zoom | Flat illustration split into registered depth layers (sky, houses, subject, foreground rail) that drift apart and push in on scroll, with an intro that settles from zoomed | illustrated brands, food, local shops, kids, tourism | light (transforms only) | same, scene re-cropped for portrait | `lib/patterns/layer-zoom.ts` + `components/sites/nook/art.tsx` | nook |
| bg-coin-drop | Round tokens (coins, flags, stickers) rain into a box and pile up with a small circle-physics solver; pointer shoves them; sleeps when settled or off screen; `settle()` static pile for reduced motion | fintech, currency, playful brands | light (about 50 DOM nodes) | smaller tokens | `lib/patterns/coin-drop.ts` (`makeCoinDrop`) | kova |
| card-notch-circle | Rounded card with a square bite out of one corner and a circle (arrow or dot) sitting in it; bite painted in the page colour with radial-gradient fillets, no clip-path, works over photos; `revealCircles()` scales circles in | law, consulting, finance, premium services, teaser cards | light | same, smaller bite | `lib/patterns/notch-card.tsx` (`NotchCorner`, `revealCircles`) | halberg |

## Text

| id | Pattern | Feel | Cost | Mobile | Where | Demo |
|---|---|---|---|---|---|---|
| text-role-rotator | Huge two-line title that cycles words with four effects in turn: roll, blur bleed, split slide, code decode | portfolios, agencies, multi-service businesses | light | same | `osayi/Site.tsx` "the title in the middle of the ink" | osayi |
| text-letter-lift | Big letters push away from the cursor like they float | any big display type | light | off | `osayi/Site.tsx` "big letters lift away" | osayi |
| text-roll-hover | Letters roll up to a copy of themselves, staggered per letter | nav links, buttons, any brand | light | n/a | `Roll` in `osayi/Site.tsx` + `.roll` CSS | osayi |
| text-word-fill | Pinned statement fills in word by word with scroll, progress bar under it | mission statements, about intros | light | same | `osayi/Site.tsx` "intro words fill in" | osayi |
| text-copper-sweep | Scrubbed per-character colour sweep (dim, accent, white) | luxury, automotive, dark themes | light (GSAP) | same | `atelier/Site.tsx` `sweepTween` | atelier |
| text-scramble | Glyphs decode into the text left to right | tech, crypto, HUD labels | light | same | `components/sites/floe/Scramble.tsx` | floe |
| text-typer | Types phrases, pauses, smart-backspaces to the shared prefix, loops; humanised timing | prompts, search bars, AI products | light | same | `lib/patterns/typer.ts` | homeroom section 2 |
| text-quote-tabs | Quote carousel on a 6s timer: an orange ring sweeps round the active person card, words rise in one by one | testimonials, press, founders | light | tabs scroll sideways | `homeroom/Site.tsx` "section 3" + `.s3-*` CSS | homeroom |
| text-char-sweep | Heading splits into characters that fade in left to right behind a lime leading edge; cycle mode fades out for scroll captions, reveal mode keeps the text | B2B, tech, energetic brands | light (one span per char) | same | `lib/patterns/char-sweep.ts` | dockline |
| text-curve | Words set along a rising semicircle section edge that fan out as you scroll | editorial, hospitality, real estate, wellness | light (text positions only) | larger second curve on phones | `lib/patterns/curve-text.tsx` | velaro |
| text-agent-type | Blocks typed in by cursors with highlighter marks drawn as the caret passes | SaaS, writing tools, AI | medium | simplified | `margin/agents.ts` | margin |
| text-split-tone | Heading changes colour exactly where it crosses a photo or panel edge: cloned into the overflow box, clone kept on the original's screen position every frame, so the box can widen or scroll freely | premium clinics, editorial, real estate, any split hero | light (2 rect reads per frame) | off (clone hidden) | `lib/patterns/split-tone.ts` (`makeSplitTone`) | calder hero + tech heading |
| text-line-fill | Heading and paragraph split into visual lines; each line inks in from dim to full colour in turn with a text-clipped gradient, scrubbed by scroll, rebuilt on resize | editorial, beauty, statements, section intros | light | same | `lib/patterns/line-fill.ts` | mirabel |
| text-tilt-lines | Big display lines swing through 3D as they cross the viewport: rise, fade in, turn around Y/Z/X from one side to the other; per-line mirror with data-tilt, onProgress hook for linked badges | playful, food, retail, bold brands | light (transforms only) | one-shot rise and flip | `lib/patterns/tilt-lines.ts` | nook |
| text-roll-marquee | Endless marquee band of huge type; every few seconds a random run of letters rolls up to an identical copy, staggered, so the word glitches in place (same letters roll in every clone, seam never shows) | sport, fitness, streetwear, events, loud promos | light | same, slower | `lib/patterns/roll-marquee.ts` (`rollMarquee`) | forma |
| text-step-plaque | Centred multi-line headline on one solid plaque that steps in and out with each line's width, every corner rounded like a sticker cut-out; SVG path rebuilt from layout boxes | sport, youth brands, campaigns, food, festivals | light | same, smaller radius | `lib/patterns/step-plaque.ts` (`stepPlaque`, `plaquePath`) | forma |
| text-count-up | Stat numbers count up from zero the first time they enter view, with prefix, suffix, decimals and separators; real number stays in markup and aria-label | education, nonprofits, B2B, annual reports, stats bands | light | same | `lib/patterns/count-up.ts` | alder stats |

## Scroll sections

| id | Pattern | Feel | Cost | Mobile | Where | Demo |
|---|---|---|---|---|---|---|
| scroll-work-reel | Pinned Three.js project reel: ink blooms over each picture and the next develops underneath, cursor ripples, index bar | portfolios, agencies, case studies | medium GPU | falls back to a filterable card stack | `components/sites/osayi/reel.ts` | osayi |
| scroll-window-reveal | Image grows from a centre box to full screen (resizing overflow box, never clip-path tweens) | automotive, architecture, hospitality | light | same | `atelier/Site.tsx` `makeBox` | atelier |
| scroll-sticky-steps | Sticky media on one side, steps scroll on the other, next image grows from centre | process, how-it-works, services | light | stacked | `atelier/Site.tsx` "STEPS" | atelier |
| scroll-split-services | Full-screen split, sticky media wipes up per service | service businesses, clinics, studios | light | stacked | `atelier/Site.tsx` "SERVICES" | atelier |
| scroll-band | Marquee band that drifts, speeds up with scroll and flips with direction | skills, services, client lists | light | same | `osayi/Site.tsx` "skills band drifts" | osayi |
| scroll-hello-slide | Two halves of a headline slide together as the section enters | about sections | light | same | same block as scroll-band | osayi |
| scroll-phone-coverflow | Phone frame fixed in the centre, room cards slide under it in 3D (rotateY, scale, blurred far cards), drag or arrows, title rolls, cards fan out on entry | apps, catalogues, portfolios of screens | medium | swipe + pill pagination | `homeroom/Site.tsx` "phone catalog" + `.cat` CSS | homeroom |
| scroll-video-rail | Rail of 9:16 testimonial cards; the most visible one plays and opens its quote; mouse drag with inertia | testimonials, UGC, creators | light (photos) / medium (video) | swipe, snap | `homeroom/Site.tsx` "testimonial rail" | homeroom |
| scroll-sketch-draw | A single-stroke line drawing draws itself on behind a section (pathLength=1 + dashoffset) | home, architecture, craft, hospitality | light | same | `components/sites/homeroom/Sketch.tsx` + `drawOn` | homeroom quotes, footer |
| scroll-mosaic-assemble | A tile index blown up 2x that scroll-scrubs into a gapless colour mosaic, with self-drawn grid lines that travel with the tiles; centre card shrinks into the logo tile | bright brands, agencies, kids, education, category or services index | light (transforms only) | own vector table, works at 390px | `lib/patterns/mosaic-assemble.ts` | kiteframe |
| scroll-arch-sections | Semicircle and arch-topped sections that rise over pinned photos; a big title sits inside the arch | real estate, hospitality, spas, interiors | light | same | `components/sites/velaro/Sections.tsx` | velaro |
| scroll-location-track | Horizontal location strip with a drawn route line and travel times to nearby places | real estate, hotels, venues, local services | light (SVG) | drag to see more | `components/sites/velaro/Sections.tsx` | velaro |
| scroll-panels | Parallax panels with letter-stagger titles | galleries, collections | light | same | `atelier/Site.tsx` "Panels parallax" | atelier |
| scroll-photo-stack | Sticky photo frame where each next photo rises from the bottom by resizing its overflow box (no clip-path), settles from a slight zoom and pushes the one below up; `onIndex` swaps titles and lists | clinics, studios, services, process | light | stacked cards | `lib/patterns/photo-stack.ts` (`makePhotoStack`) | calder services |
| scroll-step-list | Numbered list slider: big rows scroll under a label line, active row solid and the rest dim, matching image crossfades, an 01 / 06 counter rolls; scrub with `set` or step with `go` | technology, features, process, menus | light | arrow carousel | `lib/patterns/step-list.ts` (`makeStepList`) | calder technology |
| scroll-zipper-statement | Pinned sentence of words, pill chips and small SVG illustrations scrolls sideways; each part zips into place (even parts drop in tilted, odd parts rise in tilted, slight overshoot) | playful premium, beauty, food, family brands | light (transforms only) | parts stack in centred groups and fade in | `lib/patterns/zipper-statement.ts` + `components/sites/mirabel/Sections.tsx` "Statement" | mirabel |
| scroll-fan-deck | Arched cards on one bottom pivot fan out like playing cards; pinned and scrubbed one card per 60vh with snapping; page background recolours per card | product lines, collections, series, menus | light | not pinned: swipe + dots | `lib/patterns/fan-deck.ts` (`makeFanDeck`, `pinFanDeck`, `bindFanDrag`) | mirabel |
| scroll-skew-edges | Colour section whose top edge leans in as it arrives and bottom edge leans out as it leaves (two skewY bands, no clip-path), overlapping its neighbours | food, retail, franchises, playful brands | light | steeper angles | `lib/patterns/skew-edges.ts` | nook |
| scroll-sticky-stage-steps | Sticky illustrated stage scrolls through panels (map, store with format and pack tabs and prices, day countdown while the store builds) beside a numbered step list | franchises, onboarding, how-it-works, pricing packs | light (SVG) | stage on top, active step below | `components/sites/nook/Sections.tsx` Steps | nook |
| scroll-scatter-stack | Loose grid of small photos on a pinned stage; on scroll each flies to a slot, grows and lands with a random tilt, building a messy stack behind a headline | gyms, hotels, venues, multi-location brands, portfolios | light (transforms only) | 3-column grid, fewer photos | `lib/patterns/scatter-stack.ts` (`scatterStack`) | forma |
| scroll-flip-dock | Floating badge or CTA in a fixed layer Flip-hops into docking slots inside sections as they scroll in (flies, spins, takes the slot's size and rotation), then returns home | playful, food, retail, streetwear, events | light | disable via `enabled()` | `lib/patterns/flip-dock.ts` (`attachFlipDock`) | brava |
| scroll-lap-palette | Endless page: Lenis `infinite` plus a final section that clones the hero, so scrolling past the bottom wraps seamlessly; each lap tweens two CSS vars to the next palette | playful, food, fashion drops, festivals, portfolios | light | works on touch (`syncTouch`) | `lib/patterns/lap-palette.ts` (`attachLapPalette`, `makeLoopLenis`) | brava |
| scroll-sticky-index | Scroll progress through a sticky block split into n slices; current item gets an active class and neighbours prev/next classes, CSS does the rest; `onProgress` for continuous effects | law, consulting, finance, calm editorial, any "why us" list | light (class changes only) | same | `lib/patterns/sticky-index.ts` (`stickyIndex`) | halberg |
| scroll-drag-marquee | Endless photo strip that drifts, stops while the pointer rests on a card, can be dragged and flung (vertical page scroll still works) | schools, hospitality, galleries, community | light | swipe | `lib/patterns/drag-marquee.ts` | alder |
| scroll-arch-carousel | Centred endless carousel: active slide changes from a circle into a wide arch through CSS, neighbours peek in, caption card swaps; arrows, dots, keyboard, swipe | education, values, team, product lines | light | arrows below, smaller slides | `lib/patterns/arch-carousel.ts` | alder values |
| scroll-scatter-gather | Cards and photos float up around a sticky headline, pass through a loose layout, gather into a stack and leave upward as the headline shrinks; CSS sticky, no pin spacer | fintech, apps, SaaS, product features | light (transforms only) | same, smaller cards | `lib/patterns/scatter-gather.ts` | kova |
| scroll-wedge-reveal | Triangular wedge rises from the bottom of a colour section; the copy layer's clip-path polygon is set every frame from numbers (never tweened as a string), so the headline changes colour along the wedge | bold brands, fintech, CTAs, section changes | light | same | `lib/patterns/wedge-reveal.ts` (`wedgeReveal`) | kova |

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
| nav-hide-show | Fixed nav that hides scrolling down, returns scrolling up, turns solid after the hero, CTA appears after the first section | any | light | CTA always on | `homeroom/Site.tsx` "nav" | homeroom |
| ui-loader-dots | Dotted progress bar loader for 3D sites | 3D, web3 | light | same | `floe/Site.tsx` ".fl-loader" | floe |
| ui-select-notes | Select text, press Explain, a draggable note writes itself in | docs, education, AI | light | same | `components/sites/margin/Notes.tsx` | margin |
| ui-hotspots | Glass dots on a photo with ring pings; hover peeks, click pins a product callout that places itself above or below and hides dots it covers | furniture, fashion, real estate, shoppable images | light | tap | `components/sites/homeroom/screen.ts` (`open`, `layout`, `arrive`) | homeroom |
| ui-before-after | Draggable before/after splitter with keyboard support, a blurred loading intro, a sweep reveal and letter drops | renovation, cleaning, detailing, beauty, design | light | drag (vertical scroll still works) | `homeroom/screen.ts` (`makeBA`) | homeroom |
| ui-guide-popup | Lead magnet dialog: opens after 8s or 40% scroll, remembers dismissal for a week, auto carousel, inline validation, confetti success | any lead gen | light | full width | `homeroom/Site.tsx` "guide popup" + `lib/patterns/confetti.ts` | homeroom (`?guide=1`) |
| ui-roi-calc | Savings / ROI calculator: inputs to line items with assumptions in one place, currency formatting, count-up totals, sample-assumption note | B2B, SaaS, solar, insurance, any service with a payback story | light | stacked | `lib/patterns/roi-calc.ts` + `components/sites/dockline/Calc.tsx` | dockline |
| nav-glass-pill | Floating frosted pill nav with a lime primary button, dropdowns with a list left and detail right, side drawer on small screens | B2B, SaaS, modern corporate | light | burger + drawer | `components/sites/dockline/Nav.tsx` | dockline |
| ui-notch-tabs | Curved notch tabs joining sections (hanging and cut-out variants) | any sectioned landing page | light | same | `Notch` in `components/sites/dockline/bits.tsx` + `.notch` CSS | dockline |
| ui-tile-hover-outline | Tile illustrations flip from solid shapes to white outlines on hover with small moves (quotes slide in, swatches swap, curve handles slide) | bright brands, indexes, category grids | light (SVG) | tap shows default | `components/sites/kiteframe/Tiles.tsx` | kiteframe |
| ui-rotating-badge | Circular text badge logo that spins idly and speeds up with scroll velocity | hospitality, boutique brands, real estate, cafes | light | reads native scroll speed | `lib/patterns/rotating-badge.tsx` | velaro |
| ui-cookie-card | Elegant cookie card with a script heading and Accept / Decline text links | any premium site | light | full width | `components/sites/velaro/Site.tsx` "cookie" + frame in `ui.tsx` | velaro |
| ui-cart-store | In-memory cart store (add, setQty, remove, totals, free-shipping gap, onAdd event) with a React hook; wired to a header badge, a popover with qty steppers and a toast | any e-commerce or product landing page | light | popover full width | `lib/patterns/cart-store.ts` + `CartPanel` in `components/sites/mirabel/Sections.tsx` | mirabel |
| ui-app-mock | Scaled interactive app mock with a demo cursor | SaaS landing pages | light | scaled | `components/sites/margin/Studio.tsx` | margin |

## Shared rules (from README "Lessons")

- Tween resizing boxes, never clip-path strings.
- Keep heavy GPU filters and `will-change` off full-viewport layers.
- Windows partial-repaint bug: nudge a full-screen layer's opacity every frame during pinned sequences.
- Compile only the opening Three.js scene up front; `compileAsync` the rest.
- Every heavy pattern respects the Motion toggle and `prefers-reduced-motion`, and has a static fallback.
- Verify on real hardware (Thomas's Edge on Windows, 1910x1035) before calling it done.
