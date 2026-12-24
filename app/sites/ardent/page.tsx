import type { Metadata } from "next";
import { Michroma } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import "@fontsource/uncut-sans/400.css";
import "@fontsource/uncut-sans/500.css";
import Site from "@/components/sites/ardent/Site";
import "./ardent.css";

// The reference pairs a custom grotesk (stood in by Uncut Sans 500) with a light technical caps face (Geist Mono 300);
// the wordmark is set in Michroma as an original stand-in for its custom logotype.
const logo = Michroma({ subsets: ["latin"], weight: "400", variable: "--ad-logo" });

export const metadata: Metadata = {
  title: "Ardent Bespoke | Motion Library replica",
  description:
    "A fictional prestige collision repair and restoration workshop in the layout and motion of ESR Bespoke (esrbespoke.au): a black intro curtain whose wordmark rises letter by letter before the page lifts in, hero slides that wipe in with a counter-moving photo and type themselves on, a canvas gallery whose next photo rides the cursor and grows to full frame on click, a giant marques list where only the name in focus is inked beside a sticky tile, a black services list and a footer uncovered from underneath.",
};

export default function Page() {
  return (
    <div className={`${logo.variable} ${GeistMono.variable}`} style={{ ["--ad-mono" as string]: "var(--font-geist-mono)", ["--ad-sans" as string]: "'Uncut Sans'" }}>
      <Site />
    </div>
  );
}
