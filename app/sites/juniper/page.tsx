import type { Metadata } from "next";
import { Newsreader, Lexend } from "next/font/google";
import Site from "@/components/sites/juniper/Site";
import "./juniper.css";

const serif = Newsreader({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--jp-serif" });
const sans = Lexend({ subsets: ["latin"], weight: ["400"], variable: "--jp-sans" });

export const metadata: Metadata = {
  title: "The Juniper Club, residence club | Motion Library replica",
  description:
    "Fictional river residence club rebuilt 1:1 in the UI and motion of The Bend Club: a cross-fading photo hero with a large serif line, a statement that brightens word by word, a pinned day where photos wipe up over each other while a bar fills, three staggered cards rising at different speeds, an answers list and a floating inquiry card over a lake photo.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`} style={{ ["--jp-serif" as string]: serif.style.fontFamily, ["--jp-sans" as string]: sans.style.fontFamily }}>
      <Site />
    </div>
  );
}
