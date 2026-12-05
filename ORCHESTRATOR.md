# Orchestrator

How a client brief turns into a site built from the library. The `motion-library` skill runs this flow; the Parts Bin room (`/parts`) is the same picker with buttons.

## 1. Brief (5 minutes)
Write down: industry, mood (one to three words), the visitor's device, what the site must do (booking, menu, pricing, map, quote form...), and the assets on hand.
For a real prospect, get this from a diagnostic first:
- local / place-based business: `client-diagnostic` skill
- online / DTC brand: `dtc-diagnostic` skill
Use only the brand read and the "what the site must do" parts of that brief. The rest is for the sales side.

## 2. Pick
```
npm run index                      # refresh PARTS.json from PATTERNS.md, lib/patterns and the replicas
npm run pick -- --industry local --mood calm --device phone --needs booking,faq
npm run pick -- ... --json          # same plan as JSON, for the skill to read
```
The picker scores every part (industry x3, mood x2, each matched need x4, already extracted +2, proven in more replicas +0.5 each up to 3, has a phone behaviour +1 on phone briefs) and fills a page:

| slot | how many | rule |
|---|---|---|
| signature | 1 | the moment people remember; an alternative is printed too |
| section | 3 | carry the real content; needs matter most here |
| chrome | 2 | nav, cards, buttons, footer |
| type | 1 | one moving headline treatment |
| micro | 1 | desktop briefs only |

Budget rules: `--device phone` blocks heavy parts entirely; `--budget` caps the most expensive part allowed (default light on phone, medium on desktop); never more than one heavy part per page.

## 3. Review (human)
Show Thomas the plan: part id, where it sits on the page, why it fits, and its live demo link. Swap anything that feels wrong. The picker is a shortlist, not a decision.

## 4. Build
- Parts marked `module` copy straight from `lib/patterns/`.
- Parts marked `embedded` get extracted first into `lib/patterns/<id>.ts(x)` in this repo (no replica content, options for colours and sizes), the replica is pointed at it, `PATTERNS.md` "Where" is updated, and `npm run index` is rerun. Every client build therefore grows the module count.
- Process, research, photography and deploy follow the `premium-client-website` skill. Aesthetic direction (type, colour, layout rhythm) follows `frontend-design`. The library supplies motion and structure only; never a whole replica, never its copy.
- If the client also needs a proposal: `docs` (doc) or Slides for the pitch, with demo links to `/sites/<slug>` for each chosen part.

## 5. Verify
Same as the skill: 1280x800 and 390x844 captures, no phone overflow, then the deployed site on Thomas's machines. Report what was and was not checked.

## How much of each skill to use
| need | skill | how much |
|---|---|---|
| who the client is, what the site must do | client-diagnostic / dtc-diagnostic | brand read only |
| which motion and sections | motion-library + this flow | all of it |
| look and feel | frontend-design | type, palette, layout; skip its motion advice when a library part covers it |
| research, photos, build, deploy | premium-client-website | all of it, with library parts dropped in |
| proposal | docs / Slides | only when asked |
| nothing in the bin fits | motion-library section 6 (scout, rebuild one pattern) | then rerun `npm run index` |
