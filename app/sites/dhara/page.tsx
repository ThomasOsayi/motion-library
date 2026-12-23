import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import Site from "@/components/sites/dhara/Site";
import "./dhara.css";

// Fraunces is the reference's own open-source serif (72pt cut, via the opsz axis); Satoshi is stood in by Plus Jakarta Sans.
const serif = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--dh-serif" });
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["300", "400", "500", "700"], variable: "--dh-sans" });

export const metadata: Metadata = {
  title: "Dhara Ayurveda | Motion Library replica",
  description:
    "A fictional solo Ayurvedic practice in the layout and motion of Vaidya Vaishali (vaishaliayurveda.com): an italic serif hero over a portrait that the next screen slides over, philosophy statements that fade through procedural incense smoke, areas-of-focus cards with a frosted pointer label, a five-step path whose titles stack up as each photo grows open, stacked foundations screens with frosted panels cut by a clear window, a looping journal slider and a smoke footer that rises out of the page.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
