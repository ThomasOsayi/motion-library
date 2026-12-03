import type { Metadata } from "next";
import { Inter, Geist_Mono, Archivo_Black, DM_Serif_Display, Bebas_Neue, Syne, Unbounded } from "next/font/google";
import Site from "@/components/sites/dockline/Site";
import "./dockline.css";

const sans = Inter({ subsets: ["latin"], variable: "--dl-sans" }); // variable axis, so 450 works (stand-in for Suisse Intl Book)
const mono = Geist_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--dl-mono" });
/* faces for the invented wordmarks only */
const fArch = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--dl-f-arch" });
const fSerif = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--dl-f-serif" });
const fBebas = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--dl-f-bebas" });
const fSyne = Syne({ subsets: ["latin"], weight: ["700"], variable: "--dl-f-syne" });
const fUnb = Unbounded({ subsets: ["latin"], weight: ["500"], variable: "--dl-f-unb" });

export const metadata: Metadata = {
  title: "Dockline | Replica 06",
  description:
    "A fictional yard operations platform in the UI and motion of terminal-industries.com: a frosted pill nav with dropdowns, a scroll-scrubbed canvas film with char-sweep captions, notched section edges, staggered entry cards, a working savings calculator, sticky feature media, an expandable card rail and a tabbed FAQ.",
};

export default function Page() {
  return (
    <div className={[sans, mono, fArch, fSerif, fBebas, fSyne, fUnb].map((f) => f.variable).join(" ")}>
      <Site />
    </div>
  );
}
