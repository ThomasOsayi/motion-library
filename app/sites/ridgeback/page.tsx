import type { Metadata } from "next";
import { Archivo, Inter, IBM_Plex_Mono, Kaushan_Script } from "next/font/google";
import Site from "@/components/sites/ridgeback/Site";
import "./ridgeback.css";

const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--rb-wide" });
const sans = Inter({ subsets: ["latin"], variable: "--rb-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--rb-mono" });
const script = Kaushan_Script({ subsets: ["latin"], weight: "400", variable: "--rb-script" });

export const metadata: Metadata = {
  title: "Ridgeback Motors | Replica 28",
  description:
    "A fictional off-road EV maker reviving a 1960s utility wagon, in the UI and motion of scoutmotors.com: a filmed-looking canvas hero, a scroll film with keyed headlines and drawn underlines, a revolver of vintage postcards turning through a giant headline, a montage that cuts to a night drive, a starry camp scene and a reservation drawer.",
};

export default function Page() {
  return (
    <div className={`${wide.variable} ${sans.variable} ${mono.variable} ${script.variable}`}>
      <Site />
    </div>
  );
}
