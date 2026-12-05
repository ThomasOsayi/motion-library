// Harlow & Finch: a fictional production company. Every client, project and person here is sample content.
export const U = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

export const BRAND = { left: "HARLOW", mid: "&", right: "FINCH" };

/* hero: the client-name stack, one full-bleed still per project (stills stand in for the reference's films) */
export const PROJECTS = [
  { title: "Northvane", img: "1464822759023-fed622ff2c3b" },
  { title: "Coralie", img: "1515886657613-9f3515b0c78f" },
  { title: "Lumen & Rye", img: "1596462502278-27bfdc403348" },
  { title: "Stride Nine", img: "1500530855697-b586d89ba3ee" },
  { title: "Velour", img: "1529139574466-a303027c1d8b" },
  { title: "Overlook", img: "1506905925346-21bda4d32df4" },
  { title: "Kasa", img: "1522335789203-aabd1fc54bc9" },
];

export const ABOUT = {
  title: ["Hand", "us", "the", "brief."],
  copy: "Production partners for brands and agencies. Calm on set. Exact on budget. Nothing left to chance.",
};

export const REEL = "1485846234645-a62644f84728";

export const SERVICES = [
  "Worldwide Production",
  "Line Producing",
  "Set Design & Builds",
  "Casting & Talent",
  "Art Buying",
  "Motion",
  "Stills",
  "Content Engines",
  "Virtual Production",
  "Post Production",
  "Edit & Finish",
];

/* client wall: names set in type, a few set as invented wordmarks (lg = logo style) */
type Label = { t: string; lg?: "spaced" | "serif" | "thin" | "mono" | "script" | "block" };
export const CLIENTS: [Label, Label][] = [
  [{ t: "Maison Ardent" }, { t: "Oaklore", lg: "thin" }],
  [{ t: "PELLIER", lg: "spaced" }, { t: "Coralie" }],
  [{ t: "Ines & Marlo" }, { t: "VOSK", lg: "block" }],
  [{ t: "Brume", lg: "serif" }, { t: "Saskia Bloom" }],
  [{ t: "Atelier Nine", lg: "script" }, { t: "Teodor Lind" }],
  [{ t: "Halvane" }, { t: "OBEL", lg: "spaced" }],
  [{ t: "VERRA", lg: "serif" }, { t: "Lumen & Rye" }],
  [{ t: "Ottoline" }, { t: "north/vane", lg: "mono" }],
  [{ t: "Marguerite Sol" }, { t: "Stride Nine" }],
  [{ t: "Ondine Skin" }, { t: "Pascal Ferro" }],
  [{ t: "KAI\\", lg: "block" }, { t: "Wren Studio" }],
  [{ t: "Amaya Rue" }, { t: "LUNEA", lg: "thin" }],
  [{ t: "Clove", lg: "script" }, { t: "Fennimore" }],
  [{ t: "Kasa" }, { t: "Sole Theory" }],
  [{ t: "Brightwell" }, { t: "Merit", lg: "serif" }],
  [{ t: "A R L E N", lg: "spaced" }, { t: "Velour" }],
  [{ t: "Halvane" }, { t: "Pique" }],
];

export const OFFICES = [
  { city: "New York", tz: "America/New_York" },
  { city: "Los Angeles", tz: "America/Los_Angeles" },
  { city: "Mexico City", tz: "America/Mexico_City" },
];

export const CONTACT = { email: "hello@harlowfinch.example", founderLabel: "Founder, Executive Producer:", founder: "Ada Harlow" };
export const SOCIALS = ["Instagram", "LinkedIn"];
export const LEGAL = ["Privacy Policy", "Terms of Use"];
export const NAV = ["Home", "Work", "About", "Contact"];
