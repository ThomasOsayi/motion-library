// Aubeline: a fictional linen label (robes, towels and throws). All copy is original sample copy for a design replica.

import type { AmbienceVoice } from "@/lib/patterns/chapter-ambience";
import type { SkyPair } from "@/lib/patterns/day-sky-gradient";

export type Photo = { src: string; alt: string; cls: string; speed: number; shape: "wide" | "tall" };

export type Chapter = {
  id: string;
  label: string;
  script: string;
  title: string;
  body: string[];
  bodyCls: string;
  wrapCls: string;
  sky?: SkyPair;          // colours this chapter brings (the first chapter uses the base)
  voice: AmbienceVoice;
  cta?: "access";
  form?: boolean;
  photos: Photo[];
};

export const BASE_SKY: SkyPair = ["#6C8AC7", "#E9E0E5"];

export const CHAPTERS: Chapter[] = [
  {
    id: "sec1",
    label: "Sunrise",
    script: "First Light",
    title: "Morning reaches you before the noise does",
    body: ["The day opens slowly.", "Let it begin with linen, not a list."],
    bodyCls: "",
    wrapCls: "is-sunrise",
    voice: { notes: [196, 293.66, 392], cutoff: 900, noise: 0.012, noiseBand: 2600, tremolo: 0.09 },
    cta: "access",
    photos: [
      { src: "/aubeline/sunrise-1.jpg", alt: "Woman in a loose white shirt against a pale sky (stock photo)", cls: "p-sun-l", speed: 0.5, shape: "wide" },
      { src: "/aubeline/sunrise-2.jpg", alt: "Sheer curtain over a window at first light (stock photo)", cls: "p-sun-t", speed: 0.4, shape: "tall" },
    ],
  },
  {
    id: "sec2",
    label: "Morning",
    script: "Easy Warmth",
    title: "A slow morning is a kindness you give yourself.",
    body: ["We make robes and towels for that hour. Light to wear, quick to dry and softer with every wash."],
    bodyCls: "t-morning",
    wrapCls: "is-morning",
    sky: ["#FFD580", "#E5F6FF"],
    voice: { notes: [261.63, 329.63, 392, 493.88], cutoff: 1400, noise: 0.008, noiseBand: 3000, tremolo: 0.14 },
    photos: [
      { src: "/aubeline/morning-1.jpg", alt: "Woman in a pale dress in warm morning sun (stock photo)", cls: "p-mor-r", speed: 0.7, shape: "wide" },
      { src: "/aubeline/morning-2.jpg", alt: "Woman at a garden table looking out over green hills (stock photo)", cls: "p-mor-l", speed: 0.5, shape: "tall" },
    ],
  },
  {
    id: "sec3",
    label: "Midday",
    script: "Unhurried",
    title: "Keep your own pace while the day rushes on.",
    body: ["Rest is not a reward. It is a habit.", "Aubeline pieces go from the bath to the pool to the train, washed stone soft and made to stay with you."],
    bodyCls: "t-midday",
    wrapCls: "is-midday",
    sky: ["#64A6E9", "#D8F4F9"],
    voice: { notes: [220, 329.63, 440, 554.37], cutoff: 1100, noise: 0.05, noiseBand: 480, tremolo: 0.11 },
    photos: [
      { src: "/aubeline/midday-1.jpg", alt: "Woman in a striped shirt sitting at the edge of a pool (stock photo)", cls: "p-mid-l", speed: 0.5, shape: "wide" },
      { src: "/aubeline/midday-2.jpg", alt: "Striped towel on sand with a cold drink and sunglasses (stock photo)", cls: "p-mid-t", speed: 0.9, shape: "tall" },
      { src: "/aubeline/midday-3.jpg", alt: "Sunlight on rippling water (stock photo)", cls: "p-mid-b", speed: 0.4, shape: "wide" },
    ],
  },
  {
    id: "sec4",
    label: "Golden Hour",
    script: "Together",
    title: "Made at home. Made to be lived in.",
    body: ["Aubeline began at a kitchen table, where two friends drew the robe neither of them could find. Every piece keeps their rule: simple things, made well, used every day."],
    bodyCls: "t-golden",
    wrapCls: "is-midday",
    sky: ["#FFA070", "#FFE5EE"],
    voice: { notes: [174.61, 261.63, 349.23, 440], wave: "triangle", cutoff: 950, noise: 0.01, noiseBand: 1800, tremolo: 0.08 },
    form: true,
    photos: [
      { src: "/aubeline/golden-1.jpg", alt: "Woman wrapped in a white towel at the pool steps (stock photo)", cls: "p-gold-l", speed: 0.8, shape: "tall" },
      { src: "/aubeline/golden-2.jpg", alt: "Towels drying on a line by the sea (stock photo)", cls: "p-gold-r", speed: 0.5, shape: "wide" },
      { src: "/aubeline/golden-3.jpg", alt: "Stack of folded towels in low warm sunlight (stock photo)", cls: "p-gold-b", speed: 0.4, shape: "wide" },
    ],
  },
  {
    id: "sec5",
    label: "Dusk",
    script: "Wind Down",
    title: "The evening calls you in. Back to yourself. Back to soft.",
    body: ["Pull the throw close and let the light go. Aubeline is made for these in between hours, from first light to lamplight."],
    bodyCls: "t-midday",
    wrapCls: "is-dusk",
    sky: ["#DBDFF3", "#E8BEC8"],
    voice: { notes: [146.83, 220, 293.66, 349.23], cutoff: 620, noise: 0.02, noiseBand: 320, tremolo: 0.06 },
    photos: [
      { src: "/aubeline/dusk-1.jpg", alt: "Silhouette of a woman holding up the setting sun (stock photo)", cls: "p-dusk-r", speed: 0.9, shape: "tall" },
    ],
  },
];

export const FORM = {
  lead: "Join the list for the first collection and a small gift with your first order.",
  label: "Email",
  privacy: "How we look after your details",
  join: "Join the Waitlist",
  done: "Thank you, you are on the list. (Sample form: nothing was sent.)",
};

export const NIGHT = {
  title: "coming soon",
  line: "The first collection is nearly finished. You will see it first.",
  sub: "Join the list and a small welcome gift waits in your first order.",
  button: "Subscribe",
  modalButton: "Join the List",
  credit: "Design replica, Motion Library",
  legal: "Privacy & Cookies",
  legal2: "Cookie Policy",
};
