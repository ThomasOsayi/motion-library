import type { Metadata } from "next";
import { Antic_Didone, Jost, Montserrat, Allura } from "next/font/google";
import Site from "@/components/sites/solaria/Site";
import "./solaria.css";

const didone = Antic_Didone({ subsets: ["latin"], weight: ["400"], variable: "--sr-didone" });
const light = Jost({ subsets: ["latin"], weight: ["300"], variable: "--sr-light" });
const ui = Montserrat({ subsets: ["latin"], weight: ["400", "500"], variable: "--sr-ui" });
const script = Allura({ subsets: ["latin"], weight: ["400"], variable: "--sr-script" });

export const metadata: Metadata = {
  title: "Grand Hotel Solaria | Motion Library replica",
  description:
    "Fictional seafront grand hotel rebuilt 1:1 in the UI and motion of Grand Hotel Vesuvio: a translucent header with a booking tab, a slow hero with a drawn wave line and monogram, pale blue bands with Didone capitals, script headings that write themselves in, a scattered editorial grid of framed photos opening from an inset at different speeds, centred paragraphs rising line by line and a misty sea footer.",
};

export default function Page() {
  const v = { ["--sr-didone" as string]: didone.style.fontFamily, ["--sr-light" as string]: light.style.fontFamily, ["--sr-ui" as string]: ui.style.fontFamily, ["--sr-script" as string]: script.style.fontFamily };
  return (
    <div className={`${didone.variable} ${light.variable} ${ui.variable} ${script.variable}`} style={v}>
      <Site />
    </div>
  );
}
