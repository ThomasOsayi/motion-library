import type { Metadata } from "next";
import { Gilda_Display, Inter } from "next/font/google";
import Site from "@/components/sites/mareka/Site";
import "./mareka.css";

const serif = Gilda_Display({ subsets: ["latin"], weight: "400", variable: "--mk-serif" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--mk-sans" });

export const metadata: Metadata = {
  title: "Mareka River Collection | Replica 29",
  description:
    "A fictional safari lodge collection in the UI and motion of Tengile MalaMala: a quiet cream page of light serif type, an offset two-line hero over wildlife, a beaded border, paragraphs that fill word by word, lodge cards unveiled from below, a cursor-led wildlife gallery, photos scattered at different depths round a conservation heading, a draggable staff strip and a slide-in enquiry form.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
