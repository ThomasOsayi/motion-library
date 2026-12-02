// Registry of every replica in the library. Add one entry per site.
export type Replica = {
  slug: string; // route: /sites/<slug>
  name: string;
  reference: string; // the award-winning site whose UI/motion is replicated
  category: string;
  stack: string[];
  techniques: string[];
  thumb: string;
  added: string;
};

export const REPLICAS: Replica[] = [
  {
    slug: "atelier",
    name: "Atelier",
    reference: "https://forgeautomotive.co.uk/",
    category: "Luxury / Automotive",
    stack: ["Next.js", "GSAP ScrollTrigger", "Lenis"],
    techniques: [
      "Intro gate with blur word reveal",
      "Pinned hero to manifesto crossfade",
      "Sticky stepped story with clip-path image swaps",
      "Scroll-scrubbed word opacity",
      "Full-screen sticky service carousel",
      "Clip-path image stack",
      "Letter-stagger titles on parallax panels",
      "Animated canvas grain",
      "Clip-path menu overlay",
    ],
    thumb: "https://images.unsplash.com/photo-1719467292463-9a9a3490d69e?auto=format&fit=crop&w=960&q=75",
    added: "2026-12-01",
  },
];
