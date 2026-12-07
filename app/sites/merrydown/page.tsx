import type { Metadata } from "next";
import { Caveat_Brush, Quicksand, Fredoka } from "next/font/google";
import Site from "@/components/sites/merrydown/Site";
import "./merrydown.css";

const display = Caveat_Brush({ subsets: ["latin"], weight: ["400"], variable: "--md-display" });
const sans = Quicksand({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--md-sans" });
const chunky = Fredoka({ subsets: ["latin"], weight: ["700"], variable: "--md-chunky" });

export const metadata: Metadata = {
  title: "Merrydown Farm | Motion Library replica",
  description:
    "A fictional Harrowshire dairy farm attraction in the UI and motion of The Ice Cream Farm: a split-screen splash chooser with generated white paint-splash blobs for two venues that fades in and out, a header with a ticket-stub Book Tickets tab and teal drop-down menus, a grey info bar whose top edge drips like melting ice cream, a Book Now tab with a perforated ticket button, three colour step cards that slide in from the left, an events carousel and a looping speech-bubble quote carousel.",
};

export default function Page() {
  return (
    <div className={`${display.variable} ${sans.variable} ${chunky.variable}`}>
      <Site />
    </div>
  );
}
