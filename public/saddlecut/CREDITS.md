# Saddlecut image credits

Saddlecut is a fictional one-person leather workshop made for the Motion Library as a design replica after
krakenindustries.co. None of these images shows it; the commission photos are stock pictures of leather goods by other
makers, used as samples, and no pictured item was made or sold by Saddlecut.

Photos from Unsplash (Unsplash License), cropped and resized; the hero was tinted toward the accent yellow.

| File | Use | Source |
|---|---|---|
| hero.jpg, hero-m.jpg (sea swell at dusk, sky tinted yellow) | Home hero | https://images.unsplash.com/photo-1518837695005-2083093ee35b |
| gallery/1.jpg (hand holding a brown bifold wallet) | Sample commission 1 | https://images.unsplash.com/photo-1606503825008-909a67e63c3d |
| gallery/2.jpg (brown leather satchel on a rock) | Sample commission 2 | https://images.unsplash.com/photo-1473188588951-666fce8e7c68 |
| gallery/3.jpg (brown wallet in the air) | Sample commission 3 | https://images.unsplash.com/photo-1627123424574-724758594e93 |
| gallery/4.jpg (tan leather shoulder bag) | Sample commission 4 | https://images.unsplash.com/photo-1600857062241-98e5dba7f214 |
| gallery/5.jpg (shelf of stacked wallets) | Sample commission 5 | https://images.unsplash.com/photo-1517254797898-04edd251bfb3 |
| gallery/6.jpg (brown leather backpack) | Sample commission 6 | https://images.unsplash.com/photo-1622560480605-d83c853bc5c3 |
| gallery/7.jpg (watch on a leather strap) | Sample commission 7 | https://images.unsplash.com/photo-1564594985645-4427056e22e2 |
| gallery/8.jpg (red leather handbag) | Sample commission 8 | https://images.unsplash.com/photo-1584917865442-de89df76afd3 |

Generated for this replica (no photos):

- `leathers/*.webp`: the 14 sample leather textures, value noise and blurred grain over each colour
  (`tools/saddlecut-renders/leathers.py`).
- `models/*.jpg`: the wallet "past commission" stills, original SVG renders of the five sample models on generated
  concrete, timber and slate, rasterised in headless Chromium (`tools/saddlecut-renders/render.js`).
- `thumb.jpg`: a screenshot of the replica.

Drawn in code: the SADDLECUT wordmark (set in Big Shoulders), the shield badge with a crossed awl and harness needle,
the wallet line drawings, the Badge / Wordmark / Island tag emblems and the luggage tag outline
(`components/sites/saddlecut/art.tsx`, `lib/patterns/engrave-tag.tsx`).
