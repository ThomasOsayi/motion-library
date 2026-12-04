import type { Metadata } from "next";
import { Inter_Tight, Newsreader, Archivo } from "next/font/google";
import Site from "@/components/sites/fanfare/Site";
import "./fanfare.css";

const sans = Inter_Tight({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--ff-sans" });
const serif = Newsreader({ subsets: ["latin"], weight: ["300", "400"], variable: "--ff-serif" });
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--ff-wide" });

export const metadata: Metadata = {
  title: "Fanfare, events and venues studio | Motion Library replica",
  description:
    "A fictional events and venues studio in the UI and motion of Iventions: crossing lilac spotlight planes that swing in and sway with the pointer, a two-tone giant wordmark blended into them, a hero card that grows into a full-screen reel, photo-filled statement type, colour cards that tilt away as the next one covers them, a wedge reveal, pinned stat counters and an angled lime slab menu.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${serif.variable} ${wide.variable}`}>
      <Site />
    </div>
  );
}
