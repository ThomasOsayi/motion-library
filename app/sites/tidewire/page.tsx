import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import Site from "@/components/sites/tidewire/Site";
import "./tidewire.css";

// IBM Plex Sans and Plex Mono, the reference's families (open source, from Google Fonts).
const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], style: ["normal", "italic"], variable: "--tw-plex" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--tw-plex-mono" });

export const metadata: Metadata = {
  title: "Tidewire | Motion Library replica",
  description:
    "A fictional integration engineering studio for freight software in the layout and motion of Indisea (indisea.com): one thick connector tube routed live down the whole page and scrubbed by scroll, cycling marker highlights in the hero, a velocity marquee of sample platforms, a measured hub-and-branch diagram and colour-flooding hover cards.",
};

export default function Page() {
  return (
    <div className={`${plex.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
