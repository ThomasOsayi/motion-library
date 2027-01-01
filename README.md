# Motion Library

A growing library of award-level websites (mostly from Awwwards) rebuilt 1:1 in layout,
scroll choreography and transitions, with brand, copy and photography swapped out so each
one is a clean starting point for client work.

## Pattern catalog

Reusable pieces of every replica, with brand fit, cost and mobile behaviour, are listed in [PATTERNS.md](PATTERNS.md). New client sites are assembled from it.

## Structure

```
app/page.tsx                 Library index: the 3D reading room (reads lib/library.ts and PATTERNS.md)
components/library/          Shelf.tsx (bookshelf, reader, card catalog) and books.ts (wing + spine per slug)
app/sites/<slug>/page.tsx    One route per replica
app/sites/<slug>/<slug>.css  Replica styles, all nested under .<slug>
components/sites/<slug>/     Replica components and content
lib/library.ts               Registry: add one entry per replica
public/<slug>/thumb.jpg      Index thumbnail (also the book cover)
```

## Rules for new replicas

- Recreate structure, motion and interaction from scratch. Never copy the reference site's
  code, logo, copy, photos, video, 3D models or audio.
- Scope every style under the replica's root class so sites never collide.
- Use Unsplash (or client) imagery and write fresh copy.
- Register the site in `lib/library.ts` with its reference URL and the techniques it shows.
- Shelve it as a book: registering it in `lib/library.ts` puts it on the index shelves automatically
  (wing guessed from its category, spine colour hashed from the slug). For a proper spine, add the slug to
  `WING_OF` and `SPINES` in `components/library/books.ts` with the replica's own background, ink colour and
  type style (`serif`, `cond`, `display`, `sans` or `type`). Its thumbnail becomes the book's reader page.

## Replicas

| # | Name | Reference | Stack |
|---|------|-----------|-------|
| 01 | Atelier | forgeautomotive.co.uk | Next.js, GSAP ScrollTrigger, Lenis |
| 02 | Margin | content.software | Next.js, WebGL, GSAP ScrollTrigger, Lenis |
| 03 | Floe | igloo.inc | Next.js, Three.js, WebGL post-processing, Web Audio |
| 04 | Thomas Osayi | vandanar.design | Next.js, WebGL, Three.js, Lenis, View Transitions |
| 05 | Homeroom | firstchair.app | Next.js, GSAP ScrollTrigger, Lenis, WebGL |
| 06 | Dockline | terminal-industries.com | Next.js, GSAP ScrollTrigger, Lenis, Canvas 2D |
| 07 | Kiteframe | brand.dropbox.com | Next.js, CSS transforms, SVG |
| 08 | Velaro Residences | era-residence.com | Next.js, GSAP ScrollTrigger, Lenis |
| 09 | Calder Dental Atelier | aventuradentalarts.com | Next.js, GSAP ScrollTrigger, Lenis |
| 10 | Mirabel | penelope-care.com | Next.js, GSAP ScrollTrigger, Lenis |
| 11 | Nook 24 | grabandgo.pt | Next.js, GSAP ScrollTrigger, Lenis, SVG, Web Audio |
| 12 | Forma Club | phive.pt | Next.js, GSAP ScrollTrigger, Lenis, SVG, Web Audio |
| 13 | Brava Pizza | triplettapizza.com | Next.js, GSAP ScrollTrigger + Flip, Lenis, SVG |
| 14 | Halberg Lowe | kuemmerlein.de | Next.js, GSAP ScrollTrigger, Lenis |
| 15 | Alder Ridge School | overlake.org | Next.js, GSAP, Lenis, SVG, Web Audio |
| 16 | Kova | jeton.com | Next.js, GSAP ScrollTrigger, Lenis, CSS/SVG |
| 17 | Brightside Fest | flowfest.co.uk | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 18 | Umbra | oflyn.fr | Next.js, Three.js, GSAP ScrollTrigger, Lenis |
| 19 | Casa Volpe | bertani.net | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 20 | Tessel | icomat.co.uk | Next.js, Three.js, GSAP ScrollTrigger, Lenis |
| 21 | Arden Film Foundation | siena.film | Next.js, Three.js, GSAP, Lenis, Web Audio |
| 22 | Vellara | santionispirits.com | Next.js, Three.js, GSAP ScrollTrigger, Lenis |
| 23 | Lindgren Studio | floema.com | Next.js, Three.js, GSAP ScrollTrigger, Lenis |
| 24 | Halvorsen Museum | getty.edu/tracingart | Next.js, Three.js, GSAP, Lenis |
| 25 | Relay Editions | shopify.com/editions/winter2026 | Next.js, GSAP ScrollTrigger, Lenis, WebGL |
| 26 | Maison Orrery | cartier-waw-0225.dev.60fps.fr | Next.js, Three.js, GSAP, Lenis |
| 27 | Rio Castell | landonorris.com | Next.js, Three.js, GSAP ScrollTrigger, Lenis |
| 28 | Ridgeback Motors | scoutmotors.com | Next.js, GSAP ScrollTrigger, Lenis, Canvas 2D |
| 29 | Moko Mania | ponpon-mania.com | Next.js, Three.js, GSAP, Web Audio |
| 30 | Thinkwell | mindmarket.com | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 31 | Nullpoint Academy | why.zero.university | Next.js, Three.js, Web Audio |
| 32 | Kinetica | animejs.com | Next.js, Three.js, GSAP ScrollTrigger, Lenis |
| 33 | Apotheka | phamilypharma.com | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 34 | Toolshed | osmo.supply | Next.js, GSAP ScrollTrigger, Lenis, Canvas 2D |
| 35 | Bonebox | lamalama.com | Next.js, WebGL2, GSAP, Lenis |
| 36 | Frostline | kelvinzero.com | Next.js, Three.js, GSAP ScrollTrigger, Lenis |
| 37 | Kestrel Barbers | myrendezvous.ca | Next.js, GSAP ScrollTrigger, Lenis |
| 38 | Avelar Cafés | deltacafes.com | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 39 | Mareka River Collection | tengilemalamala.com | Next.js, GSAP ScrollTrigger, Lenis |
| 40 | Pello | noho.ink | Next.js, GSAP ScrollTrigger, Lenis |
| 41 | Paddock 41 | 363sudbury.com | Next.js, GSAP |
| 42 | Bellino | delice.ca | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 43 | Evermore Health | functionhealth.com | Next.js, GSAP ScrollTrigger, Lenis |
| 44 | Hold Up! Tape Co. | sweet-tape.com | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 45 | Casa Olea | casamomo.at | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 46 | Wren & Ink | sondertattoolondon.com | Next.js, GSAP ScrollTrigger, Lenis |
| 47 | Voltbun | thunder-buns.com | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 48 | Villa Ondina | hotelaurelia.online | Next.js, GSAP ScrollTrigger, Lenis |
| 49 | Anvl | ironflow.pro | Next.js, Three.js, GSAP ScrollTrigger, Lenis |
| 50 | Baseline Method | reconnectmethod.fr | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 51 | Northstead Realty | internestrealty.com | Next.js, GSAP ScrollTrigger, Lenis |
| 52 | Hazel's Hives | nettiesbees.com | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 53 | Goblin Sours | sour.gg | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 54 | Vennholt Kola | letzkola.lu/en | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 55 | Tuned | dialedcoffee.com | Next.js, Three.js, GSAP ScrollTrigger, Lenis |
| 56 | Rally House | breakpoint-club.com | Next.js, GSAP ScrollTrigger, Lenis |
| 57 | Ninety South | white-desert.com | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 58 | Clara | faithibiza.com | Next.js, GSAP ScrollTrigger, Lenis |
| 59 | Half / Light | stillform.homes | Next.js, GSAP ScrollTrigger, Lenis, three.js |
| 60 | Ashgrove | milkhoneyla.com | Next.js, GSAP ScrollTrigger, Lenis |
| 61 | Quarry | moto-card.com | Next.js, GSAP ScrollTrigger, Lenis, three.js, Canvas 2D |
| 62 | Pícaro | bar-topas.ch | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 63 | Neel | qissa.co.uk | Next.js, GSAP ScrollTrigger, Lenis, Canvas 2D |
| 64 | Bosco Nero | ledeliziedeltartufo.com | Next.js, GSAP ScrollTrigger, Lenis |
| 65 | Lookout | starpartysl.com | Next.js, Canvas 2D, GSAP |
| 66 | Vecindad | coloniazacamil.com | Next.js, three.js, GSAP |
| 67 | Fadeline Barber Co. | premium-barbershop.ca | Next.js, GSAP ScrollTrigger, Lenis |
| 68 | Chez Lune | blanchettesoho.co.uk | Next.js, GSAP ScrollTrigger |
| 69 | Linde Rooms | casamomo.at | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 70 | The Abstainer | therechabite.com.au | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 71 | Verity Dentistry | rejuv-health.com | Next.js, GSAP ScrollTrigger, Lenis |
| 72 | Solano | terrenohotel.com | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 73 | Lumea Private Island | velaaprivateisland.com | Next.js, GSAP ScrollTrigger, Lenis |
| 74 | Vesper Tattoo | sondertattoolondon.com | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 75 | Amani River Collection | tengilemalamala.com | Next.js, GSAP ScrollTrigger, Lenis |
| 76 | Gravelwood Weekend | gravelleduparc.com | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 77 | Wagtail Animal Clinic | kindredpetcare.com | Next.js, GSAP ScrollTrigger, Lenis |
| 78 | Fanfare | iventions.com | Next.js, GSAP ScrollTrigger, Lenis, SVG, Canvas 2D |
| 79 | Still Hour | yogabynina.com | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 80 | The Juniper Club | thebendclub.com | Next.js, GSAP ScrollTrigger, Lenis |
| 81 | Grand Hotel Solaria | vesuvio.it | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 82 | Ash Creek Wagyu | kingriver.com.au | Next.js, GSAP ScrollTrigger, Lenis, CSS 3D |
| 83 | Chomp Burgers | cravburgers.shop | Next.js, GSAP ScrollTrigger, MotionPath, Lenis, SVG |
| 84 | The Atelier by Nora Vale | thestudiobyjuliegranger.com | Next.js, GSAP ScrollTrigger, Lenis, CSS grid |
| 85 | Club Bellbird | clubcharlestown.com.au | Next.js, GSAP ScrollTrigger, Lenis, CSS scroll snap |
| 86 | Vitalo Health Coach | bevel.health | Next.js, GSAP ScrollTrigger, Lenis, CSS UI mockups |
| 87 | Kakaw Chocolat | theobromachocolat.com | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 88 | Nalu Coconut Co. | palmo.co.in | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 89 | Cardón | ballenacabo.com | Next.js, GSAP ScrollTrigger, Lenis |
| 90 | Sparkway Cleaning | homeaglow.com | Next.js, GSAP ScrollTrigger |
| 91 | Suds Car Wash | dontdrivedirty.com | Next.js, GSAP ScrollTrigger |
| 92 | Haulwell Moving | getbellhops.com | Next.js, GSAP ScrollTrigger |
| 93 | Aerie Heat Pumps | quilt.com | Next.js, GSAP ScrollTrigger |
| 94 | Ridgeline Roofing | klindworthroofing.com | Next.js, GSAP ScrollTrigger, Lenis |
| 95 | Hollis Homes | havenconstructions.com.au | Next.js, GSAP ScrollTrigger, Lenis |
| 96 | Fernbrook Landscapes | cedarsprings.net | Next.js, GSAP ScrollTrigger, Lenis |
| 97 | Halo Skin Studio | muselaserspa.com | Next.js, GSAP ScrollTrigger, Lenis |
| 98 | Kirana Spa | antaraspawellness.com | Next.js, GSAP ScrollTrigger, Lenis |
| 99 | Maren Hair & Art | alicehairart.se | Next.js, GSAP ScrollTrigger, Lenis |
| 100 | Tilde Nails | switch-nails.com | Next.js, GSAP ScrollTrigger |
| 101 | Solenne Clinic | klearmindclinics.com | Next.js, GSAP ScrollTrigger, Lenis |
| 102 | Alpina Dental | skyclinics.al | Next.js, GSAP ScrollTrigger, Lenis, Canvas 2D |
| 103 | Duet Therapy | twofoldny.com | Next.js, GSAP ScrollTrigger, Lenis |
| 104 | Couchwise | therapyin.london | Next.js, GSAP ScrollTrigger, Lenis |
| 105 | Toast Travel Insurance | butterinsurance.com.au | Next.js, GSAP ScrollTrigger |
| 106 | Cordova Benefits | groupesolar.com | Next.js, GSAP ScrollTrigger, Lenis |
| 107 | Daylit Vitamins | ritual.com | Next.js, GSAP ScrollTrigger |
| 108 | Puddle Pup Club | dirtydogbeautyclub.com | Next.js, GSAP ScrollTrigger, Lenis |
| 109 | Liora Vale Jewelry | nidatabba.com | Next.js, GSAP ScrollTrigger, Lenis |
| 110 | Vantal Eyewear | x8.adencys.com | Next.js, GSAP ScrollTrigger, Lenis |
| 111 | Meetwell | cal.com | Next.js, GSAP ScrollTrigger |
| 112 | Forje | nomu.store | Next.js, GSAP ScrollTrigger |
| 113 | Carely Rides | wingz.com | Next.js, GSAP ScrollTrigger, Lenis |
| 114 | Kindred Roots Foundation | higherlifefoundation.org | Next.js, GSAP ScrollTrigger, Lenis |
| 115 | Playfield Kids Foundation | fondation.canadiens.com | Next.js, GSAP ScrollTrigger, Lenis |
| 116 | Zoomies Walk Club | dontboardme.com | Next.js, GSAP ScrollTrigger, SplitText, Lenis, SVG |
| 117 | Harlow & Finch | bennettandclive.com | Next.js, GSAP ScrollTrigger, Lenis |
| 118 | Larchmere | kozowood.com | Next.js, GSAP ScrollTrigger, Lenis, Web Audio |
| 119 | Mara Ellingsen | ottografie.nl | Next.js, GSAP, CSS grid |
| 120 | Ostra Interiors | aebeleinteriors.com | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 121 | Wildstem | ohlesfleurs.com | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 122 | Dulcie | bernicebakery.com | Next.js, GSAP ScrollTrigger, Lenis, Canvas 2D, SVG |
| 123 | Kerrow Architecture | oharchitecture.com.au | Next.js, GSAP ScrollTrigger, CustomEase, Lenis |
| 124 | Merrydown Farm | theicecreamfarm.co.uk | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 125 | Ferrand Hale | cahnwilson.com | Next.js, CSS transitions, IntersectionObserver |
| 126 | Liaison | curatr.paris | Next.js, GSAP ScrollTrigger, Lenis, CSS mask |
| 127 | Ilse Marsh Pilates | trevorblountpilates.com | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 128 | Oriel Clay | ombiastudio.com | Next.js, GSAP, Lenis |
| 129 | Halyard Records | rcarecords.com | Next.js, GSAP ScrollTrigger, Lenis, SVG |
| 130 | Calloway Ballet | arraisballet.com | Next.js, GSAP, Lenis, SVG |
| 131 | Ostrander Museum | franshalsmuseum.nl | Next.js, GSAP, CSS scroll-snap |
| 132 | Kernwell Type Foundry | pangrampangram.com | Next.js, Lenis, SVG, Web Animations API |
| 133 | Zumi Mate | manayerbamate.com | Next.js, Three.js, GSAP ScrollTrigger, Lenis, SVG |
| 134 | Lanterna | dragone.com | Next.js, Canvas 2D, SVG, CSS transitions |
| 135 | Morsel Chocolate | simplychocolate.dk | Next.js, SVG, CSS transitions |
| 136 | Quire Editions | mendo.nl | Next.js, CSS keyframes, IntersectionObserver |
| 137 | Lumen Folio | daylightcomputer.com | Next.js, GSAP ScrollTrigger, Lenis, Canvas 2D, SVG |
| 138 | Holloway | coutumes.com | Next.js, CSS transitions, scroll-snap |
| 139 | Kelowood Saunas | iglucraft.com | Next.js, CSS keyframes, IntersectionObserver |
| 140 | Hooray | superlist.craftedbygc.com | Next.js, Three.js, GSAP ScrollTrigger, Lenis |
| 141 | Lightwell | powerhouse-company.com | Next.js, GSAP, CSS transforms, Pointer Events |
| 142 | Tova Lind | alitwotimes.com | Next.js, Lenis, CSS transitions, IntersectionObserver |
| 143 | Dogear Book Club | aardvarkbookclub.com | Next.js, GSAP ScrollTrigger, Lenis, CSS 3D, SVG |
| 144 | Cuspwell | meetdandy.com | Next.js, GSAP ScrollTrigger, SVG, CSS transitions |
| 145 | Fieldmark | agorespace.com | Next.js, GSAP ScrollTrigger, Lenis, CSS 3D, Canvas 2D, SVG |
| 146 | Sevenmile | morrow.valerian.studio | Next.js, Lenis, Web Animations API, IntersectionObserver |
| 147 | Ember Road | reddottours.com | Next.js, GSAP ScrollTrigger, Lenis, CSS transitions |
| 148 | Velmora Mills | davaris.gr | Next.js, Three.js, GSAP ScrollTrigger, SplitText, Lenis |
| 149 | Cellara Biologics | polpharmabiologics.com | Next.js, Three.js, GSAP ScrollTrigger, SplitText, Flip, Lenis |
| 150 | Mesaline Television | monument.tv | Next.js, GSAP ScrollTrigger, Lenis, Canvas 2D, CSS clip-path variables |
| 151 | Loudly Kind | fineacts.co | Next.js, GSAP ScrollTrigger, SplitText, CustomEase, Canvas 2D text metrics |
| 152 | Reelhouse | filmbot.com | Next.js, GSAP ScrollTrigger, SplitText, DrawSVG, Lenis, CSS 3D |
| 153 | Brockley Valuations | foxvaluations.com.au | Next.js, GSAP, SVG stroke drawing, IntersectionObserver |
| 154 | Calmont Wealth | sereinwealth.com | Next.js, rAF scroll engines, SVG mask, backdrop-filter |
| 155 | Nodewell IT | weevolveit.com | Next.js, Three.js, GSAP ScrollTrigger + SplitText, Lenis, SVG filters |
| 156 | LULL. | drinkstill.nz | Next.js, Three.js, GSAP ScrollTrigger, SplitText, Lenis |
| 157 | Cairnway | to-top.ch | Next.js, GSAP ScrollTrigger, Lenis, CSS 3D, SVG |
| 158 | Corbel Talent | spheredigitalrecruitment.com | Next.js, Lenis, CSS transitions, SVG |
| 159 | Hepatica Foundation | liver.ca | Next.js, CSS transitions, SVG stroke drawing |
| 160 | Talus Mountain Guides | alpineguides.co.nz | Next.js, GSAP ScrollTrigger, SVG |
| 161 | Tidewire | indisea.com | Next.js, SVG stroke drawing, requestAnimationFrame, native scroll |
| 162 | Rightbench | assistantly.com | Next.js, CSS transitions, IntersectionObserver, SVG |
| 163 | Ampleaf Power | basepowercompany.com/core | Next.js, CSS custom-property scroll film, SVG |
| 164 | Wickwell Lightworks | hueylightshop.com | Next.js, CSS transitions, Pointer Events, SVG, IntersectionObserver |
| 165 | The Off Ramp | degroeneafslag.nl | Next.js, CSS sticky, IntersectionObserver, requestAnimationFrame springs, SVG |
| 166 | Leeward Yacht Group | rapideyachtgroup.com | Next.js, GSAP ScrollTrigger, CSS sticky, SVG, requestAnimationFrame |
| 167 | Fallowmere Country Club | elmridgecc.com | Next.js, GSAP ScrollTrigger, Lenis, CSS transitions, IntersectionObserver, SVG |
| 168 | Dhara Ayurveda | vaishaliayurveda.com | Next.js, GSAP ScrollTrigger, Lenis, WebGL, CSS sticky, backdrop-filter |
| 169 | Fernhill Trust | opportunity.waltonfamilyfoundation.org | Next.js, GSAP ScrollTrigger, SplitText, Lenis, SVG |
| 170 | Ardent Bespoke | esrbespoke.au | Next.js, GSAP ScrollTrigger, CustomEase, Lenis, Canvas 2D, CSS sticky |
| 171 | Driftway | lightshiprv.com | Next.js, GSAP ScrollTrigger, Lenis, CSS sticky, SVG mask |
| 172 | Rootwell Institute | instituteofhealth.com | Next.js, GSAP ScrollTrigger, SplitText, Lenis, CSS transitions |
| 173 | Nocte Parfums | omrbeauty.com | Next.js, CSS transitions and keyframes, Pointer Events |
| 174 | Plinth Studio | monolith.nyc | Next.js, GSAP, Lenis infinite, three.js renders, CSS transitions |
| 175 | Ledra | patike.ch | Next.js, three.js, Lenis, Canvas 2D, CSS transitions |
| 176 | Tallon | armoiresmathurin.com | Next.js, GSAP, CSS transitions, Pointer Events |
| 177 | Sparkplum | driveberry.fr | Next.js, GSAP + ScrollTrigger, Lenis, WAAPI |
| 178 | Sovrane Events | monarque-evenements.com | Next.js, GSAP ScrollTrigger + SplitText + Draggable, Lenis, SVG |
| 179 | Haunted Marrow Flats | hauntedbouldercity.com | Next.js, Lenis, CSS keyframes, IntersectionObserver, WAAPI |
| 180 | Les Garances | coquelicots.nl | Next.js, GSAP ScrollTrigger, Lenis, SVG goo filter |
| 181 | Twelve Pines | 21oaks.org | Next.js, GSAP ScrollTrigger, Lenis, SVG hotspots |
| 182 | Harbour Table Fortnight | thessalonikistopiato.gr | Next.js, GSAP ScrollTrigger, Lenis, SVG pixel art |
| 183 | Tallyforth | sincro.es | Next.js, GSAP ScrollTrigger + SplitText, Lenis, WebGL, CSS sticky |
| 184 | Aubeline | lunasol-ts.webflow.io | Next.js, GSAP ScrollTrigger, Web Audio, CSS transitions |
| 185 | June Bright | dawnsaunders.com | Next.js, CSS transitions + keyframes, IntersectionObserver, pointer events, SVG |
| 186 | Benchcut | metriccivil.ca | Next.js, GSAP ScrollTrigger + SplitText, Lenis, CSS sticky |
| 187 | Saddlecut | krakenindustries.co | Next.js, React state + localStorage, CSS transitions, IntersectionObserver, Canvas 2D, SVG |
| 188 | Fieldday Rewind | decathlonyestalgia.com | Next.js, GSAP ScrollTrigger + SplitText, Lenis, SVG, CSS clip-path |
| 189 | Aveline Sorel | melinegobet.fr | Next.js, GSAP ScrollTrigger + SplitText, Lenis, SVG textPath, CSS sticky |
| 190 | Deeproot Gardens | rapidkert.com | Next.js, three.js, CSS 3D, SVG |
| 191 | Paceline | day1-run.webflow.io | Next.js, GSAP ScrollTrigger + SplitText + DrawSVG, Lenis, SVG masks |

## Testing tools

- `?debug=1` on a replica route shows a live readout of the values driving the main transition.
- `?play=1` (Atelier) skips the intro and loops the approach-window transition slowly, so it can be
  watched on any device without scrolling.
- Floe: `?p=0.5` jumps to a point in the film (0 to 1, skips the intro), `?play=1` auto-plays it.
  All 3D is generated in `components/sites/floe/engine.ts`; textures are CC0 from Poly Haven.
  Headless Chromium renders it with `--use-angle=swiftshader --enable-unsafe-swiftshader`.

- Cellara: `?snap=vial` (or line, hero, bubbles, helix, plus `&p=0..1`) renders one glass-lab scene full screen with `window.__snap()` returning a PNG; the stills in `public/cellara` were made this way.

- LULL.: the can label is painted in code (`components/sites/lull/label.ts`) and the shop / phone card cans are PNG snapshots of the same three.js stage taken at load (`makeCanStage(...).snapshot()`).

- Brockley: `?intro=1` replays the hero film (it plays once per tab), `?intro=0` lands on the finished drawing (use it for captures).

- Sorel: `?intro=0` skips the pill loader (it plays on every desktop visit, like the reference; never on phones). The swallow, emblems, flourish and wordmark are original SVG in `components/sites/sorel/art.tsx`; the watercolour flowers are generated; photos are Unsplash (see `public/sorel/CREDITS.md`).

- Nodewell: `?intro=0` skips the 000% loader (it plays once per tab, never on phones).

- Rightbench: the owl mascot, bench mark and all artwork are original SVG in `components/sites/rightbench/art.tsx`; portraits are Unsplash (see `public/rightbench/CREDITS.md`).
- Ampleaf: press P (or Learn more) to run the guided tour; any wheel, touch or key stops it.

- Deeproot Gardens: the ground film is three.js (`lib/patterns/strata-block.ts`); it needs WebGL, and headless Chromium renders it with `--use-angle=swiftshader --enable-unsafe-swiftshader`. Reduced motion or no WebGL gives the stacked layout. Photos are Unsplash (see `public/deeproot/CREDITS.md`).

- Paceline: `?intro=0` skips the someday to paceline loader (it plays on every hard load, never under reduced motion; use it for captures).

- Homeroom: `?guide=1` opens the guide popup right away, `?guide=0` never shows it (use it for captures).

- Wickwell: the World switch is remembered per tab (sessionStorage `wickwell-world`); `?pop=0` keeps the newsletter band away (use it for captures). All drawings (room, objects, moth, hare, frames, lantern bearer) are original SVG in `components/sites/wickwell/art.tsx`; photos are Unsplash (see `public/wickwell/CREDITS.md`).

- The Off Ramp: the rocket beside Fly me to the moon and every section button rain their own stickers up the screen; all stickers, the TV, mailbox and icons are original SVG / CSS in `components/sites/offramp/art.tsx`; photos are Unsplash (see `public/offramp/CREDITS.md`).

- Leeward: the chart contours and map shapes are generated from seeds in `lib/patterns/chart-lines.ts`; the logo, helm and icons are original SVG; photos are Unsplash (see `public/leeward/CREDITS.md`). Listings, people, figures and reviews are labelled samples.

- Fallowmere: the cartouche logo, heron crest, pin flag and icons are original SVG (`components/sites/fallowmere/art.tsx`); photos are Unsplash (see `public/fallowmere/CREDITS.md`). The info bar weather is a labelled sample (`weatherBar` can go live via Open-Meteo); figures, hours and contact details are samples. Contact / Inquire links play the stripe page wipe before jumping to the footer.
- Dhara: the incense smoke is procedural (`lib/patterns/smoke-field.ts`, no photo); the monogram, line icons and arrows are original SVG; photos are Unsplash and the portrait is a stock subject (see `public/dhara/CREDITS.md`). The practice, practitioner, credentials and figures are labelled samples; the footer carries a not-medical-advice disclaimer.

- Fernhill Trust (`/sites/groundwork`): `?chapter=N` (1 to 8) skips the intro and lands on a chapter, `?skip=1` only skips the intro (use either for captures). Every survey figure is invented sample data and labelled so; photos are Unsplash (see `public/groundwork/CREDITS.md`).

- Ardent Bespoke: `?intro=0` skips the black wordmark curtain (use it for captures). The wordmark is set in Michroma as a stand-in logotype; photos are Unsplash (see `public/ardent/CREDITS.md`). The workshop, addresses and contacts are samples; marque names imply no endorsement.
- Driftway: `?intro=0` skips the round-window loader (use it for captures). The mask hero and card stack run only on fine pointers; on touch the hero is a plain photo. The mark is original SVG; photos are Unsplash stock (see `public/driftway/CREDITS.md`), not one real product. The company, figures and journal stories are samples.
- Rootwell Institute: the hero film and testimonial videos are replaced by photo slideshows and labelled sample profile stills (no quotes); photos are Unsplash (see `public/rootwell/CREDITS.md`). Courses, figures and answers are samples, and the footer says it is not medical advice.
- Nocte Parfums: Add to cart on the Ember spotlight fills an in-memory sample cart and opens the drawer (nothing is sent anywhere); the hero film and teaser films are stills with a slow drift, and the teaser play buttons pause it. Photos are Unsplash (see `public/nocte/CREDITS.md`); the brand, products, prices and copy are samples.
- Plinth Studio: `?piece=p05&m=ash` (p01 to p16; ash, basalt or trav) opens a piece page and skips the loader. Every piece is an original design rendered in three.js by `tools/plinth-renders/` (run `node tools/plinth-renders/drive.js public/plinth/pieces`); no photos. The studio, pieces, figures and lead times are samples.
- Ledra: `?film=0` skips the sky film for the plain shop (as reduced motion and software WebGL do), `?film=1` forces it (headless SwiftShader), `?intro=0` skips the preloader and `?p=0.5` jumps into the film (0 to 1). The first wheel, key or swipe autoplays the film; Skip or Escape jumps to the shop. Every product is an original SVG render (`public/ledra/CREDITS.md`); the workshop, products, prices and editions are samples and the cart takes no orders.
- Tallon: `?intro=0` skips the grey load curtain (use it for captures); `?project=harbour` (or larch, fernmoor, slate, linden, moss) opens the sample project page. The wordmark, partner marks and icons are original SVG (`components/sites/tallon/art.tsx`); photos are Unsplash (see `public/tallon/CREDITS.md`). Projects, people, partner associations, addresses and figures are samples.
- Sparkplum: `?intro=0` skips the percent loader (it plays once per tab; use it for captures). The phone screens, logo, icons, tick gauge and region map are original SVG / CSS (`components/sites/sparkplum/art.tsx`, map cells in `mapdata.ts`); photos are Unsplash (see `public/sparkplum/CREDITS.md`). Garages, people, reviews (all labelled Sample review), figures and contact details are samples.
- Sovrane Events: `?intro=0` skips the crest and wordmark loader (use it for captures), `?form=1` or `#plan` opens the Plan your event modal. The crest, arches, sun, ray bars and partner marks are original SVG (`components/sites/sovrane/art.tsx`); photos are Unsplash and the founder portrait is a stock subject (see `public/sovrane/CREDITS.md`). The founder, project, venue, partners and figures are samples and the form sends nothing.
- Haunted Marrow Flats: `?intro=0` skips the mist loader (use it for captures), `?tickets=1` opens the sample box office. The fog bitmap and spirit orb are generated (`public/marrow/fog.webp`, `spirit.webp`); the Hollow Pint mark, stars and sample media marks are original SVG (`components/sites/marrow/art.tsx`); photos are Unsplash and the guide portrait is a stock subject (see `public/marrow/CREDITS.md`). The tour, taproom, guide, nearby spots, nights and rating are samples and the box office books nothing.
- Les Garances: the house mark, heart, arrows and footer wild flowers are original SVG (`components/sites/garance/art.tsx`); section edges are generated (`lib/patterns/cloud-edge.tsx`); photos are Unsplash and the hosts are a stock couple (see `public/garance/CREDITS.md`). The hosts, address, reviews (labelled samples), availability and prices are samples and the booking form sends nothing.
- Twelve Pines: hero hotspots live in `components/sites/twelvepines/content.ts` (SLIDES, drawn in each photo's 2000x1125 space). Icons, scribbles, clouds, pin and the footer line drawing are original SVG (`art.tsx`, `lib/patterns/scribble-underline.tsx`); photos are Unsplash and the residents are stock portraits (see `public/twelvepines/CREDITS.md`). The community, university, floor plans, prices, walking times, quotes (labelled samples) and contact details are samples; buttons go nowhere.
- Harbour Table Fortnight (`/sites/harbourtable`): `?intro=0` skips the mosaic drop on load (use it for captures). The hero mosaic map is `HERO_MAP` in `components/sites/harbourtable/Site.tsx`; the pixel logo, lighthouse mark, pixel icons, sticker, partner marks and footer mosaic wordmark are original SVG (`art.tsx`); photos are Unsplash and the chefs are stock portraits (see `public/harbourtable/CREDITS.md`). The city of Saltmere, the fortnight, its dates, restaurants, chefs, recipes, patrons and partners are samples; the desktop Menu button only shows on the compact header (as on the reference), and buttons go nowhere.
- Tallyforth: the tally mark, news icons, sample client marks and partner mark are original SVG (`components/sites/tallyforth/art.tsx`); the Careers water is generated in WebGL (`lib/patterns/caustic-water.ts`, a CSS gradient when WebGL is missing); photos are Unsplash and the people are stock subjects (see `public/tallyforth/CREDITS.md`). The firm, figures, clients, quotes (labelled Sample quote), articles, carbon badge and partner are samples; tiles and links jump in page.
- Aubeline (`/sites/aubeline`): no loader (the reference has none). The sound toggle plays a generated Web Audio bed per chapter (`lib/patterns/chapter-ambience.ts`, voices in `components/sites/aubeline/content.ts`), no audio files; the Get Early Access button opens the sliding sheet, Escape closes it. The wordmark, social glyphs, sound and close icons are original SVG (`art.tsx`); photos are Unsplash and every person is a stock subject (see `public/aubeline/CREDITS.md`); the footer photo stands in for the reference's video with a slow CSS drift. The label, its founders story, collection and gift are samples and the three email forms send nothing.
- June Bright: `?intro=0` skips the sunrise loader (it plays once per tab; use it for captures), `?intro=1` replays it. The hero portrait is an Unsplash stock subject cut out of its studio backdrop with OpenCV GrabCut (`june.webp`); the two book covers are original SVG (`components/sites/junebright/art.tsx`); photos are Unsplash (see `public/junebright/CREDITS.md`). June Bright, her books, rating, reviews (all labelled Sample review), letters and FAQ answers are samples; buttons jump in page and nothing is sent.
- Benchcut: `?intro=0` skips the outline wordmark loader (it plays once per tab; use it for captures), `?intro=1` forces it. The hero line drawing is generated from the hero photo itself (grabCut mask plus XDoG edges, `public/benchcut/outline.jpg`), so the photo wipe lands on its own lines; the wordmark, icons, sample client and association marks are original SVG (`components/sites/benchcut/art.tsx`); photos are Unsplash stock (see `public/benchcut/CREDITS.md`). The company, valley, projects, clients, crew initials, figures and reviews (labelled Sample review) are samples; the reel and crew story videos are stills and buttons go nowhere.
- Saddlecut: `?s=wallets` (or leather, tags, tag-leather, order) opens a configurator screen directly; the cart, tags and contact fields persist in localStorage (`saddlecut-*` keys; clear them for clean captures). No loader, smooth scroll or custom cursor (the reference has none). The wallet stills are original SVG renders (`node tools/saddlecut-renders/render.js public/saddlecut`) and the 14 leather textures are generated (`python3 tools/saddlecut-renders/leathers.py public/saddlecut/leathers`); the badge, wordmark, wallet line drawings and tag emblems are original SVG (`components/sites/saddlecut/art.tsx`); the sea and commission photos are Unsplash stock (see `public/saddlecut/CREDITS.md`). The workshop, island, models, prices, leathers, shipping and commissions are samples and the request form sends nothing.

## Lessons (apply to every replica)

- Never tween `clip-path` strings with GSAP: browsers shorten `inset()` values and GSAP pairs numbers
  in order, so edges snap. Resize an `overflow: hidden` box and counter-offset its inner layer instead.
- Keep GPU load low on full-screen pinned layers: no filters on full-viewport layers, no big
  `scale()` on filtered images, no `will-change` on many elements, bake brightness into images.
- Some Windows GPU drivers mis-place Chromium's partial repaint region (stale pixels outside a
  bottom-left box). During heavy pinned sequences, nudge a full-screen layer each frame.
- Create non-pinning ScrollTriggers after the pins above them (or trigger off the pin-spacer), otherwise
  their start and end positions ignore the pin spacing and colour or state changes fire in the wrong place.
- Measure decorative shapes with offsetLeft/offsetTop, not getBoundingClientRect, when a reveal transform may be active at
  measuring time. In StrictMode dev, guard async intro work with an `alive` flag and remove every listener.
- A `ScrollTrigger.create({ start: 0, end: "max", onUpdate })` used for a hide-on-scroll header can stop firing on phones
  with Lenis running; use a plain scroll listener for header show/hide.
- Heavy references can take 5 to 50 s per headless screenshot (SwiftShader): run captures in the background with long
  timeouts and blocked video; Wikimedia Commons rate-limits through the proxy, so retry slowly.
- GLSL `patch` is a reserved word under WebGL2. When an engine renders into linear targets with custom shaders, turn three's
  ColorManagement off while it runs and restore it on unmount.
- Some references scroll a custom element, not the window (lamalama); scroll that element or use the wheel when capturing.
- Stopping `npx next start` by the npx PID leaves the `next-server` child running on the port, serving a stale build (400s for new chunks). Kill that child by its own PID as well.
- Verify on real hardware (Windows laptop, Edge, touchpad) at 1910x1035 as well as headless at
  1280x800 and 390px. Log values at fine scroll steps; screenshots alone miss jumps.

## Dev

```
npm install
npm run dev
```
