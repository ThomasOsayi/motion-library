import type { Metadata } from "next";
import { Libre_Caslon_Text, Inter_Tight } from "next/font/google";
import Site from "@/components/sites/ellingsen/Site";
import "./ellingsen.css";

// Big Caslon stand-in: Libre Caslon Text, set at 0.9x the reference sizes so glyph width and cap height match
const serif = Libre_Caslon_Text({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--el-serif" });
const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500"], variable: "--el-sans" });

export const metadata: Metadata = {
  title: "Mara Ellingsen | Motion Library replica",
  description:
    "A fictional Oslo beauty and fashion photographer in the UI and motion of Ottografie: a black loader whose counter rolls to 99 between category names, a serif wordmark and photos that wipe up from a bottom strip, then a fixed full-screen category carousel on a virtual scroll where giant serif titles hand off to their first letter, scatter grids of portraits fly between categories and a frosted dark island morphs between category, project, next-category and browse states.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
