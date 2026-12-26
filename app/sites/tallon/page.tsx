import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import Site from "@/components/sites/tallon/Site";
import "./tallon.css";

// The reference sets everything in Neue Haas Grotesk Display (Typekit) at 500 / 600, with a heavy stacked logotype.
// Inter Tight is the closest free stand-in: the same tight, neutral grotesk width at 500 / 600, and 800 for the wordmark.
const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--tl-sans" });

export const metadata: Metadata = {
  title: "Tallon | Motion Library replica",
  description:
    "A fictional family kitchen and bathroom cabinetmaker in the layout and interactions of Mathurin (armoiresmathurin.com): a grey load curtain, a stacked navy wordmark whose column of links folds into a navy pill bar on scroll, a gliding project slider with a crossfading photo, clip and ink-panel photo reveals, word-masked line reveals, a sticky stack of project photos that lift away, an eight-step process list with a sticky photo, a parallax approach card, a footer with a navy call to action, a phone menu overlay and a project page.",
};

export default function Page() {
  return (
    <div className={sans.variable}>
      <Site />
    </div>
  );
}
