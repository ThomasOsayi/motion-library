import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Pinyon_Script, Space_Mono, Figtree, Sora } from "next/font/google";
import Site from "@/components/sites/nullpoint/Site";
import "./nullpoint.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--np-serif" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--np-script" });
const mono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--np-mono" });
const sans = Figtree({ subsets: ["latin"], variable: "--np-sans" });
const disp = Sora({ subsets: ["latin"], variable: "--np-disp" });

export const metadata: Metadata = {
  title: "Nullpoint Academy | Replica 31",
  description:
    "A fictional school about starting from zero, in the UI and motion of why.zero.university: a frozen loader you unlock by drawing a zero, clay hands, a coin orbit, a garden that shatters into glass, burning banknotes, a paper storm, a portal you hold open and an explorable city map. Three.js, generated sound.",
};

export const viewport: Viewport = { themeColor: "#1c4839", width: "device-width", initialScale: 1, maximumScale: 1, userScalable: false };

export default function Page() {
  return (
    <div className={`${serif.variable} ${script.variable} ${mono.variable} ${sans.variable} ${disp.variable}`}>
      <Site />
    </div>
  );
}
