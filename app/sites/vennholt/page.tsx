import type { Metadata } from "next";
import { Jost } from "next/font/google";
import Site from "@/components/sites/vennholt/Site";
import "./vennholt.css";

const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--vh-sans" });

export const metadata: Metadata = {
  title: "Vennholt Kola, local soda | Motion Library replica",
  description:
    "A fictional local soda brand in the UI and motion of Lët'z Kola: one long scroll story on a sticky stage with a chapter counter and dot nav, a code-drawn bottle that changes liquid and label per flavour, red town silhouettes that rise and fall with flying birds, a self-drawing outline bottle, five full-colour flavour panels with giant outline words, a returnable-bottle loop and a polaroid finale.",
};

export default function Page() {
  return (
    <div className={sans.variable}>
      <Site />
    </div>
  );
}
