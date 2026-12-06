import type { Metadata } from "next";
import { Noto_Serif_Display, Archivo, Mrs_Saint_Delafield } from "next/font/google";
import Site from "@/components/sites/ostra/Site";
import "./ostra.css";

const serif = Noto_Serif_Display({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--os-serif" });
const sans = Archivo({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--os-sans" });
const script = Mrs_Saint_Delafield({ subsets: ["latin"], weight: ["400"], variable: "--os-script" });

export const metadata: Metadata = {
  title: "Ostra Interiors | Motion Library replica",
  description:
    "A fictional turnkey interior and exterior design studio in the UI and motion of Æbele Interiors: a white monogram loader that lifts away, a giant gold serif wordmark whose letters rise into a collage of photos moving at their own scroll speeds, display lines whose letters turn in on 3D cubes, handwritten script words that write themselves, a page colour that eases between cream and white, rolling-letter links, a bottom-right index nav and a delayed promo popup.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable} ${script.variable}`}>
      <Site />
    </div>
  );
}
