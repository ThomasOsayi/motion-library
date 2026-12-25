// Plinth Studio: a fictional collectible stone furniture studio. Every piece, figure and detail is a sample.
export type MaterialId = "ash" | "basalt" | "trav";
export const MATERIALS: { id: MaterialId; name: string; note: string }[] = [
  { id: "ash", name: "Ash Limestone", note: "A soft grey limestone with pale threads, honed to a matte finish." },
  { id: "basalt", name: "Basalt", note: "A dense volcanic stone, near black, with a fine open pore." },
  { id: "trav", name: "Travertine", note: "A warm cream travertine, banded and filled, sealed for daily use." },
];

export type Piece = {
  id: string; model: string; title: string; wide?: boolean;
  dims: string; lead: string; weight: string; crated: string; about: string;
};

export const PIECES: Piece[] = [
  { id: "p01", model: "P_01", title: "Chair", dims: "W62 × D56 × H76 cm", lead: "10 to 12 weeks", weight: "Approx. 140 kg", crated: "Approx. 175 kg", about: "Four blocks and nothing else: a seat laid across two thick legs and a back that rises straight from it. The joins are left visible so you can read how the chair was put together." },
  { id: "p02", model: "P_02", title: "Side_Table", dims: "Ø54 × H53 cm", lead: "8 to 10 weeks", weight: "Approx. 70 kg", crated: "Approx. 92 kg", about: "A round top resting on two slabs that cross at the centre. Seen from any side the base reads as a single wall, and from above as a plus sign." },
  { id: "p03", model: "P_03", title: "Counter_Stool", dims: "Ø40 × H70 cm", lead: "8 to 10 weeks", weight: "Approx. 85 kg", crated: "Approx. 104 kg", about: "Two drums turned from one block, separated by a narrow shadow line that marks where you sit. Heavy enough to stay put on any floor." },
  { id: "p04", model: "P_04", title: "Lamp", dims: "Ø48 × H60 cm", lead: "12 to 14 weeks", weight: "Approx. 36 kg", crated: "Approx. 50 kg", about: "A carved shade on a slim column, lit from beneath so the light pools on the table and leaves the stone in soft shadow. Dimmable, with a fabric cable." },
  { id: "p05", model: "P_05", title: "Bench", wide: true, dims: "W132 × D40 × H45 cm", lead: "10 to 12 weeks", weight: "Approx. 300 kg", crated: "Approx. 360 kg", about: "Crafted from three carved blocks, the P_05 Bench sets a long seat on two rounded piers. Its soft edges make a heavy thing look easy. Suitable for indoor and sheltered outdoor use." },
  { id: "p06", model: "P_06", title: "Console", wide: true, dims: "W140 × D38 × H78 cm", lead: "12 to 14 weeks", weight: "Approx. 380 kg", crated: "Approx. 450 kg", about: "Three tapering legs carry a thin top, like a short colonnade for a hallway. The legs narrow as they rise so the top seems to float a little." },
  { id: "p07", model: "P_07", title: "Lounge_Chair", dims: "W82 × D80 × H68 cm", lead: "14 to 16 weeks", weight: "Approx. 260 kg", crated: "Approx. 320 kg", about: "A low lounge chair built from interlocking volumes, with a loose seat pad in wool felt. The arms sit back from the front edge so the seat reads as one deep block." },
  { id: "p08", model: "P_08", title: "Coffee_Table", wide: true, dims: "W110 × D62 × H36 cm", lead: "10 to 12 weeks", weight: "Approx. 210 kg", crated: "Approx. 260 kg", about: "A thick soft-cornered slab on four domed feet. Low and wide, it holds a room together without asking to be looked at." },
  { id: "p09", model: "P_09", title: "Dining_Table", wide: true, dims: "W200 × D88 × H75 cm", lead: "14 to 16 weeks", weight: "Approx. 520 kg", crated: "Approx. 610 kg", about: "A long top on two turned pillars that taper toward the floor, leaving room for knees at every seat. Seats eight; longer tops on request." },
  { id: "p10", model: "P_10", title: "Desk", wide: true, dims: "W140 × D66 × H76 cm", lead: "12 to 14 weeks", weight: "Approx. 330 kg", crated: "Approx. 395 kg", about: "One side is a solid block, the other a single column. The asymmetry gives the desk a front and a back, and a place for your knees on the open side." },
  { id: "p11", model: "P_11", title: "Sconce", dims: "W18 × D18 × H64 cm", lead: "10 to 12 weeks", weight: "Approx. 14 kg", crated: "Approx. 22 kg", about: "A rounded column for the wall with a single slot that lets the light out. Hardwired, with a concealed bracket." },
  { id: "p12", model: "P_12", title: "Planter", dims: "Ø60 × H46 cm", lead: "8 to 10 weeks", weight: "Approx. 120 kg", crated: "Approx. 150 kg", about: "A tapering drum with a sealed liner and a drain. Made for a single olive or a fig, inside or on a terrace." },
  { id: "p13", model: "P_13", title: "Daybed", wide: true, dims: "W190 × D78 × H60 cm", lead: "16 to 18 weeks", weight: "Approx. 480 kg", crated: "Approx. 560 kg", about: "A low plinth with a cushion and bolster in undyed linen. The stone base is cut in two halves that meet under the cushion, so it can be carried in." },
  { id: "p14", model: "P_14", title: "Pedestal", dims: "W42 × D42 × H90 cm", lead: "8 to 10 weeks", weight: "Approx. 160 kg", crated: "Approx. 190 kg", about: "Three blocks stacked a little off true. Use it to lift a sculpture or a vase, or on its own as one." },
  { id: "p15", model: "P_15", title: "Dining_Chair", dims: "W46 × D46 × H90 cm", lead: "10 to 12 weeks", weight: "Approx. 90 kg", crated: "Approx. 115 kg", about: "A slimmer sister to the P_01, sized for the table. Two side walls, a seat and a thin back; nothing else." },
  { id: "p16", model: "P_16", title: "Candle_Stand", dims: "Ø32 × H84 cm", lead: "6 to 8 weeks", weight: "Approx. 24 kg", crated: "Approx. 32 kg", about: "A turned column on a round foot with a small cup for a pillar candle. Made in pairs or threes." },
];

export const STUDIO = {
  name: "Plinth",
  city: "Porto, PT",
  zone: "Europe/Lisbon",
  wipeLeft: "Collectible Furniture\nand Objects",
  wipeRight: "Made In\nPorto, PT",
  about: "Plinth is a collectible furniture and objects studio working in carved stone. Each piece starts as a few large blocks chosen at the quarry and is cut, turned and honed by a small workshop in the north of Portugal. How a block is cut, where two parts meet and how the surface is finished are all part of the design.",
  trade: "The trade programme is for architects, interior designers and galleries. Members get studio pricing, finish samples, tear sheets and CAD files, and a direct line to the workshop for custom sizes.",
  contact: "studio@plinth.example",
};
