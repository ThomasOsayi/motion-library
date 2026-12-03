import type { Metadata } from "next";
import { Spectral, Inter, IBM_Plex_Mono } from "next/font/google";
import Site from "@/components/sites/homeroom/Site";
import "./homeroom.css";

const serif = Spectral({ subsets: ["latin"], weight: ["300", "400"], variable: "--hr-serif" });
const sans = Inter({ subsets: ["latin"], variable: "--hr-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--hr-mono" });

export const metadata: Metadata = {
  title: "Homeroom | Replica 05",
  description:
    "A fictional furniture membership in the UI and motion of firstchair.app: a live app screen mapped into a photo, hotspot product callouts, a before and after splitter, a 3D phone coverflow over an organic dissolve, a video testimonial rail and a confetti guide popup.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
