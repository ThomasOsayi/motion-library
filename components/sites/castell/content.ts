// Rio Castell: fictional racing driver. All names, results, places, partners and copy are sample content.
import type { LiverySpec } from "@/lib/patterns/helmet-3d";

export const IMG = (n: string) => `/castell/${n}`;

export const NAV = [
  { label: "Home", href: "#top" },
  { label: "On Track", href: "#on-track" },
  { label: "Off Track", href: "#gallery" },
  { label: "Calendar", href: "#helmets" },
];
export const SOCIALS = ["Tiktok", "Instagram", "Youtube", "Twitch"];

export const NEXT_RACE = { name: "Costa Brava", tag: "gp", team: ["Halden Racing", "since 2021"] };

export const MESSAGE = {
  eyebrow: "Message from Rio",
  a: "We took it at home. ",
  b: "Valledora GP, a weekend I will never forget. ",
};

// statement: [text, serif?]
export const STATEMENT: [string, boolean][] = [
  ["Chasing", true], [" limits, racing for ", false], ["wins", true], [", giving everything every lap. Building a ", false],
  ["legacy", true], [" in single seaters on and off the circuit.", false],
];

export type Shot = { src: string; cap: string; w: number; ratio: number; x: number; y: number; tint?: boolean; stat?: boolean };
export type Quote = { text: [string, boolean][]; x: number; y: number };
// horizontal gallery: x and y in rem on the desktop track (y from the top of the stage)
export const GALLERY: (Shot | Quote)[] = [
  { src: "p4.jpg", cap: "Valledora, 2025", w: 18.2, ratio: 1.24, x: 18, y: 14 },
  { text: [["It doesn't matter ", false], ["where", true], [" you start, it's ", false], ["how", true], [" you keep pushing from there.", false]], x: 61, y: 15 },
  { src: "p5.jpg", cap: "Awards night, 2024", w: 19.8, ratio: 1.0, x: 28, y: 48, tint: true },
  { src: "p6.jpg", cap: "Harbour circuit, 2024", w: 44, ratio: .9, x: 61, y: 34 },
  { src: "p7.jpg", cap: "Karting finals, 2016", w: 14.8, ratio: .95, x: 113, y: 6, tint: true },
  { src: "p8.jpg", cap: "Northfield, 2025", w: 21.4, ratio: .9, x: 124, y: 33, stat: true },
  { src: "p3.jpg", cap: "Long run, 2024", w: 15.4, ratio: .8, x: 163, y: 6, tint: true },
  { src: "p9.jpg", cap: "Pit wall, 2024", w: 20, ratio: 1.0, x: 155, y: 47 },
  { src: "p1.jpg", cap: "Night session, 2024", w: 34, ratio: .64, x: 186, y: 4 },
  { text: [["Since I was seven and sat in my first kart, I have worked ", false], ["every day", true], [" to turn that feeling into a career.", false]], x: 186, y: 34 },
  { src: "p11.jpg", cap: "Junior series, 2018", w: 17, ratio: 1.0, x: 232, y: 38, tint: true },
  { src: "p2.jpg", cap: "Test day, 2023", w: 24, ratio: .62, x: 254, y: 8 },
];

export const PARTNERS = ["Halden", "NORTHWIND", "Kestrel", "ORBITAL", "vela", "AUREL", "pacekart", "TESSARO", "Lumen&Co"];

const lime = "#d2ff00", ink = "#111112";
export type HelmetItem = { name: string; year: string; spec: LiverySpec; reveal: string };
export const HELMETS: HelmetItem[] = [
  { name: "Season", year: "2025", reveal: "p6.jpg", spec: { base: lime, ink, pattern: "topo", band: "CASTELL", number: "27", mono: "RC", seed: 7 } },
  { name: "Mirrorball", year: "2025", reveal: "p2.jpg", spec: { base: "#b9bcc2", pattern: "tiles", band: "CASTELL", number: "27" } },
  { name: "Night Glitter", year: "2025", reveal: "p1.jpg", spec: { base: "#1c1d22", accent: "#cfd8ff", pattern: "glitter", number: "27", band: "CASTELL", bandBg: "#d2ff00" } },
  { name: "Season", year: "2024", reveal: "p8.jpg", spec: { base: "#c6f200", ink: "#0d1a10", pattern: "topo", band: "CASTELL", number: "27", seed: 21, scale: 1.3 } },
  { name: "Porcelain", year: "2024", reveal: "p4.jpg", spec: { base: "#f1efe8", ink: "#2b4b9b", accent: "#2b4b9b", pattern: "dots", number: "27", seed: 5 } },
  { name: "Harbour", year: "2024", reveal: "p9.jpg", spec: { base: "#ff5fa2", ink: "#3a1bd6", accent: "#d2ff00", pattern: "flame", number: "27", seed: 11 } },
  { name: "Pixel", year: "2024", reveal: "p7.jpg", spec: { base: "#2ed3b7", ink: "#ff2bd1", pattern: "check", number: "27", band: "CASTELL" } },
  { name: "Dark Mode", year: "2024", reveal: "p5.jpg", spec: { base: "#151515", ink: "#4fe03a", pattern: "topo", number: "27", seed: 33 } },
  { name: "Race", year: "2023", reveal: "p11.jpg", spec: { base: "#f6e7c8", ink: "#e2462f", accent: "#1d6fe0", pattern: "dots", number: "27", seed: 9 } },
  { name: "Neon Night", year: "2023", reveal: "p3.jpg", spec: { base: "#7a3b1f", ink: "#f4d6b0", accent: "#1fd0ff", pattern: "flame", seed: 2 } },
  { name: "Chrome", year: "2023", reveal: "p3.jpg", spec: { base: "#cccccc", pattern: "chrome", number: "27", band: "CASTELL" } },
  { name: "Beach", year: "2023", reveal: "p6.jpg", spec: { base: "#fff3a0", ink: "#2a9df4", accent: "#ffffff", pattern: "split", number: "27" } },
  { name: "Court", year: "2022", reveal: "p7.jpg", spec: { base: "#e87532", ink: "#1b1b1b", pattern: "seams", number: "27" } },
  { name: "Season", year: "2021", reveal: "p8.jpg", spec: { base: "#d2ff00", ink: "#1a1a1a", accent: "#2a63ff", pattern: "stripes", number: "27", band: "CASTELL" } },
  { name: "Home Race", year: "2020", reveal: "p9.jpg", spec: { base: "#f4f4ed", ink: "#e23b2e", accent: "#1d4fd8", pattern: "stripes", number: "27", mono: "RC" } },
  { name: "Rookie", year: "2019", reveal: "p11.jpg", spec: { base: "#2246c8", ink: "#d2ff00", accent: "#ffffff", pattern: "topo", number: "27", seed: 44, scale: .8 } },
];

export const STORE = {
  eyebrow: "Castell store",
  title: ["Race", "Winners'", "Capsule"],
  body: "Mark a season to remember with a capsule made for the fans who were there for every lap. Wear it, frame it, keep it close.",
  cta: "Visit the store",
};

export const SOCIAL_CARDS = ["p8.jpg", "p6.jpg", "p4.jpg", "p1.jpg", "p11.jpg", "p9.jpg", "p2.jpg", "p7.jpg", "p3.jpg"];

export const FOOTER = { a: "Always", b: "pushing", c: "to the", d: "line." };
