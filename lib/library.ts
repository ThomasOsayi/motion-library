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
  {
    slug: "margin",
    name: "Margin",
    reference: "https://content.software/",
    category: "SaaS / Developer tools",
    stack: ["Next.js", "WebGL", "GSAP ScrollTrigger", "Lenis"],
    techniques: [
      "Fixed WebGL iridescent backdrop with blur-in on load",
      "Agent cursor swarm that types each block in",
      "Highlighter marks drawn as the caret passes",
      "Two-layer highlight colour swap on hover",
      "Select-to-explain draggable notes",
      "ASCII box tables and art in mono",
      "12-column fluid rem grid",
      "Scaled interactive app mock with demo cursor",
      "Grid-rows accordion",
      "Section-aware header chip colour",
    ],
    thumb: "/margin/thumb.jpg",
    added: "2026-12-01",
  },
  {
    slug: "floe",
    name: "Floe",
    reference: "https://www.igloo.inc/",
    category: "Venture studio / 3D",
    stack: ["Next.js", "Three.js", "WebGL post-processing", "Web Audio"],
    techniques: [
      "Virtual wheel scroll driving one 3D film",
      "Wireframe and node-network intro, white-flash swap to the rendered scene",
      "Procedural igloo from instanced blocks with light leaking through the joints",
      "Cursor-driven break-apart: blocks lift and light floods out, with numbered tags",
      "Endless loop: the film wraps back and the igloo rebuilds block by block",
      "Procedural snow terrain with slope-based rock",
      "White-out transitions with chromatic aberration",
      "Iridescent transmissive ice crystals with projected HUD labels",
      "Segmented rings assembling and a fly-through",
      "Particle cloud morphing from a cube into a mascot",
      "Scramble-decode HUD text and bracket link carousel",
      "Generated wind sound toggle",
    ],
    thumb: "/floe/thumb.jpg",
    added: "2026-12-02",
  },
  {
    slug: "osayi",
    name: "Thomas Osayi",
    reference: "https://vandanar.design/",
    category: "Portfolio / Personal",
    stack: ["Next.js", "WebGL", "Three.js", "Lenis", "View Transitions"],
    techniques: [
      "Ink-in-water fluid sim in the hero, footer and about photo tray",
      "Liquid ink cursor: trailing drops melted by an SVG goo filter",
      "Rotating title with four transition effects, letters lift from the cursor",
      "Loader: orbiting ink drops that flood and lift away",
      "Pinned three.js work reel: ink blooms, next project develops like a print",
      "Scroll-filled statement, drifting skills band, sliding hello",
      "Frosted glass dock menu, rolling letter hovers, leaning pills",
      "Champagne glitter dark mode with a circular view-transition spill",
    ],
    thumb: "/osayi/thumb.jpg",
    added: "2026-12-02",
  },
  {
    slug: "homeroom",
    name: "Homeroom",
    reference: "https://www.firstchair.app/",
    category: "Membership / Furniture e-commerce",
    stack: ["Next.js", "GSAP ScrollTrigger", "Lenis", "WebGL"],
    techniques: [
      "Live app UI mapped into a still photo with a projective matrix3d (phone on a sofa, phone in a hand)",
      "Product hotspots: glass dots, ring pings, callouts that pick above or below and dodge other dots",
      "Before and after splitter with a blur 'reading your room' intro, sweeping split and dropping letters",
      "Self-running hero tour that pauses on hover, off screen and on scroll",
      "Scroll defocus: pre-blurred photo layers fade in as the hero leaves",
      "3D phone coverflow: rotateY cards, bokeh swap on far cards, fan-out intro, rolling title",
      "Organic WebGL dissolve behind the catalog, driven by scroll",
      "Auto-advancing quote tabs with a 6s sweeping border ring and word-by-word reveal",
      "Video testimonial rail: most-visible card plays, quote expands, mouse drag with inertia",
      "Hand-drawn room sketch that draws itself on, behind quotes and footer",
      "Guide popup: timed or at 40% scroll, auto carousel, confetti success state",
      "Hide-on-scroll nav, typed prompt, Instagram gradient tag, full-width footer wordmark",
    ],
    thumb: "/homeroom/thumb.jpg",
    added: "2026-12-02",
  },
];
