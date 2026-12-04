import type { Metadata } from "next";
import { Newsreader, Open_Sans } from "next/font/google";
import Site from "@/components/sites/noravale/Site";
import "./noravale.css";

const serif = Newsreader({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--nv-serif" });
const sans = Open_Sans({ subsets: ["latin"], weight: ["400", "600"], variable: "--nv-sans" });

export const metadata: Metadata = {
  title: "The Atelier by Nora Vale | Motion Library replica",
  description:
    "Fictional online barre and pilates studio rebuilt 1:1 in the UI and motion of The Studio by Julie Granger: a soft hero with serif and italic lines, staircase discipline cards, a recognise-yourself carousel, a pinned story card that opens to the edges while phrases swap, glass panels, method cards, an accordion FAQ, an instagram slider and a quiet footer with a giant faint wordmark.",
};

export default function Page() {
  const v = { ["--nv-serif" as string]: serif.style.fontFamily, ["--nv-sans" as string]: sans.style.fontFamily };
  return (
    <div className={`${serif.variable} ${sans.variable}`} style={v}>
      <Site />
    </div>
  );
}
