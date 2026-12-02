# Motion Library

A growing library of award-level websites (mostly from Awwwards) rebuilt 1:1 in layout,
scroll choreography and transitions, with brand, copy and photography swapped out so each
one is a clean starting point for client work.

## Structure

```
app/page.tsx                 Library index (reads lib/library.ts)
app/sites/<slug>/page.tsx    One route per replica
app/sites/<slug>/<slug>.css  Replica styles, all nested under .<slug>
components/sites/<slug>/     Replica components and content
lib/library.ts               Registry: add one entry per replica
public/thumbs/<slug>.jpg     Index thumbnail
```

## Rules for new replicas

- Recreate structure, motion and interaction from scratch. Never copy the reference site's
  code, logo, copy, photos, video, 3D models or audio.
- Scope every style under the replica's root class so sites never collide.
- Use Unsplash (or client) imagery and write fresh copy.
- Register the site in `lib/library.ts` with its reference URL and the techniques it shows.

## Replicas

| # | Name | Reference | Stack |
|---|------|-----------|-------|
| 01 | Atelier | forgeautomotive.co.uk | Next.js, GSAP ScrollTrigger, Lenis |
| 02 | Margin | content.software | Next.js, WebGL, GSAP ScrollTrigger, Lenis |

## Dev

```
npm install
npm run dev
```
