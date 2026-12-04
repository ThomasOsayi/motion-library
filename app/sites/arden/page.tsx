import type { Metadata } from "next";
import { Archivo, Big_Shoulders, Cinzel } from "next/font/google";
import Site from "@/components/sites/arden/Site";
import "./arden.css";

const sans = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--ar-sans" });
const mark = Big_Shoulders({ subsets: ["latin"], axes: ["opsz"], variable: "--ar-mark" });
const serif = Cinzel({ subsets: ["latin"], variable: "--ar-serif" });

export const metadata: Metadata = {
  title: "Arden Film Foundation | Replica 21",
  description:
    "A fictional nonprofit film foundation in the UI and motion of siena.film: a black gate with a tall wordmark and a stripe flash, an ENTER click that spins a WebGL reel of rounded film frames through a light-struck whoosh, wheel and drag navigation with snapping, lens bulge, grain and speed blur, sliced title reveals and a perforated ticket menu.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${mark.variable} ${serif.variable}`}>
      <Site />
    </div>
  );
}
