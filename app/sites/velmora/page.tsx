import type { Metadata } from "next";
import { Archivo, DM_Mono } from "next/font/google";
import Site from "@/components/sites/velmora/Site";
import "./velmora.css";

// Moderat Extended (display) -> Archivo at width 125; Moderat (text) -> Archivo at width 100; Moderat Mono -> DM Mono.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--vm-sans" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--vm-mono" });

export const metadata: Metadata = {
  title: "Velmora Mills | Motion Library replica",
  description:
    "A fictional textile mill in the layout and motion of Davaris (davaris.gr): a dusty-rose hero where a real-time three.js damask cloth rises in slow swells under a wordmark that shrinks into the header, a header that morphs into a frosted floating bar, a collections swatch that grows into a full-screen pin with stripe-wiped column hovers, stacked stat cards, a curtain-revealed production film stand-in, centre-opening photos, a draggable fairs rail and a footer uncovered under the page.",
};

export default function Page() {
  return (
    <div className={`${archivo.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
