import type { Metadata } from "next";
import { Barlow_Semi_Condensed, JetBrains_Mono } from "next/font/google";
import Site from "@/components/sites/reelhouse/Site";
import "./reelhouse.css";

// The reference's custom variable sans (squared, DIN-like caps) -> Barlow Semi Condensed; its variable mono -> JetBrains Mono.
const sans = Barlow_Semi_Condensed({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--rh-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--rh-mono" });

export const metadata: Metadata = {
  title: "Reelhouse | Motion Library replica",
  description:
    "A fictional box office and ticketing platform for independent cinemas in the layout and motion of Filmbot (filmbot.com): a page that opens from a seam, a hero photo seen through a stepped checker mask that slides in, mono bracket labels, scattered photo fields drifting at their own speeds, a full-bleed photo that opens from the centre, a slot-machine feature list, a laptop that turns and opens, admin and iPad box office mock-ups, rotating quotes and a drawn stat circle.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
