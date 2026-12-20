import type { Metadata } from "next";
import { Inter_Tight, Caveat, Alfa_Slab_One } from "next/font/google";
import Site from "@/components/sites/ampleaf/Site";
import "./ampleaf.css";

// PP Neue Montreal -> Inter Tight; Dahlia Blues (script) -> Caveat; Clarendon Wide (footer wordmark) -> Alfa Slab One.
const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--al-sans" });
const script = Caveat({ subsets: ["latin"], weight: ["500", "600"], variable: "--al-script" });
const slab = Alfa_Slab_One({ subsets: ["latin"], weight: ["400"], variable: "--al-slab" });

export const metadata: Metadata = {
  title: "Ampleaf Power | Motion Library replica",
  description:
    "A fictional home battery company in the layout and motion of Base Power's Base Core page (basepowercompany.com/core): a 620svh opening film where the hero fades into a blur-word statement and one photo assembles from fifteen tiles, a scrubbed sentence with inline icons, a sticky four-step feature list on an orange rail, a grid ON / OFF house that flips to night on scroll, a factory film box that grows, a polaroid collage, a review deck that gathers into a pile and a neighbourhood that falls into night.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${script.variable} ${slab.variable}`}>
      <Site />
    </div>
  );
}
