import type { Metadata } from "next";
import { Antonio, Archivo, Permanent_Marker, Alfa_Slab_One } from "next/font/google";
import Site from "@/components/sites/forma/Site";
import "./forma.css";

const display = Antonio({ subsets: ["latin"], variable: "--fm-display" });
const body = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--fm-body" });
const brush = Permanent_Marker({ subsets: ["latin"], weight: "400", variable: "--fm-brush" });
const slab = Alfa_Slab_One({ subsets: ["latin"], weight: "400", variable: "--fm-slab" });

export const metadata: Metadata = {
  title: "Forma Club | Replica 12",
  description:
    "A fictional premium gym and wellness club chain in the UI and motion of phive.pt: a yellow loader band that opens into a slider of rolling-letter marquee bands, stepped sticker plaques, scattered club photos that fly into one stack, FITNESS and STRONG stretched to fill the screen and zooming into the club, floating weight plates, a sticky class wall and a bottom pill menu.",
};

export default function Page() {
  return (
    <div className={`${display.variable} ${body.variable} ${brush.variable} ${slab.variable}`}>
      <Site />
    </div>
  );
}
