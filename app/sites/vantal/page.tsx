import type { Metadata } from "next";
import { Inter_Tight, Archivo_Narrow } from "next/font/google";
import Site from "@/components/sites/vantal/Site";
import "./vantal.css";

const disp = Inter_Tight({ subsets: ["latin"], weight: ["500", "600"], variable: "--vt-disp" });
const narrow = Archivo_Narrow({ subsets: ["latin"], weight: ["400"], variable: "--vt-narrow" });

export const metadata: Metadata = {
  title: "Vantal Eyewear | Motion Library replica",
  description:
    "Fictional eyewear label rebuilt 1:1 in the UI of X8 Eyewear: a black editorial store where scroll scrubs a pinned frame-by-frame campaign film that slowly pushes in, a pinned product strip that slides sideways with quick-add on hover, full-screen product cards that stick and stack while the one beneath shrinks and darkens, a huge lowercase link menu that drops in and a corner drop badge.",
};

export default function Page() {
  const v = { ["--vt-disp" as string]: disp.style.fontFamily, ["--vt-narrow" as string]: narrow.style.fontFamily };
  return (
    <div className={`${disp.variable} ${narrow.variable}`} style={v}>
      <Site />
    </div>
  );
}
