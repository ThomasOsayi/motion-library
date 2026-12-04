import type { Metadata } from "next";
import { Bodoni_Moda, Work_Sans } from "next/font/google";
import Site from "@/components/sites/bosco/Site";
import "./bosco.css";

const serif = Bodoni_Moda({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--bn-serif" });
const sans = Work_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--bn-sans" });

export const metadata: Metadata = {
  title: "Bosco Nero, Italian truffles | Motion Library replica",
  description:
    "A fictional truffle house in the UI and motion of Le Delizie del Tartufo: a hero that settles under a floating product card, a turning badge, photos that wipe up and drift at their own speeds, a truffle carousel where each truffle rolls in and out, a sky-blue collage, a plate that turns with scroll and big footer links that underline on hover.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
