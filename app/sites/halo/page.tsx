import type { Metadata } from "next";
import { Cormorant, Manrope } from "next/font/google";
import Site from "@/components/sites/halo/Site";
import "./halo.css";

const serif = Cormorant({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--hl-serif" });
const sans = Manrope({ subsets: ["latin"], weight: ["400", "700"], variable: "--hl-sans" });

export const metadata: Metadata = {
  title: "Halo Skin Studio | Motion Library replica",
  description:
    "Fictional laser and skin studio rebuilt 1:1 in the UI of Muse Laser Spa: a sage and grey serif med spa with a rising hero and treatment chips, stat card placeholders, a review marquee, a tilted photo card that swaps with the hovered service, a numbered values list, before and after words splitting on scroll, team and clinic cards, glass offer cards, policy and FAQ accordions, a blog slider and a consult form, with drifting leaf shadows.",
};

export default function Page() {
  const v = { ["--hl-serif" as string]: serif.style.fontFamily, ["--hl-sans" as string]: sans.style.fontFamily };
  return (
    <div className={`${serif.variable} ${sans.variable}`} style={v}>
      <Site />
    </div>
  );
}
