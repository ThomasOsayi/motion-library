import type { Metadata } from "next";
import { Geist, Instrument_Serif, Roboto } from "next/font/google";
import Site from "@/components/sites/calmont/Site";
import "./calmont.css";

// Country Club (condensed high-contrast display serif with an italic) -> Instrument Serif 400 roman + italic;
// Geist stays Geist; the footer's Roboto stays Roboto.
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--cm-serif" });
const sans = Geist({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--cm-sans" });
const rob = Roboto({ subsets: ["latin"], weight: ["400", "500"], variable: "--cm-rob" });

export const metadata: Metadata = {
  title: "Calmont Wealth | Motion Library replica",
  description:
    "A fictional independent fiduciary wealth adviser in the layout and motion of Serein Wealth (sereinwealth.com): a full-screen landscape hero that shrinks into a card while four photo satellites arrive and ride off at their own depths, cards that lean toward the cursor, pinned mission, philosophy and promise slides that ratchet sideways on a spring, a window into the sea that grows past the screen into a glass panel, and a brown footer with a giant wordmark.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable} ${rob.variable}`}>
      <Site />
    </div>
  );
}
