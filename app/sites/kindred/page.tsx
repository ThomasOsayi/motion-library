import type { Metadata } from "next";
import { Figtree, Cinzel } from "next/font/google";
import Site from "@/components/sites/kindred/Site";
import "./kindred.css";

const sans = Figtree({ subsets: ["latin"], weight: ["400", "500"], variable: "--kf-sans" });
const serif = Cinzel({ subsets: ["latin"], weight: ["700"], variable: "--kf-serif" });

export const metadata: Metadata = {
  title: "Kindred Roots Foundation | Motion Library replica",
  description:
    "Fictional development foundation rebuilt 1:1 in the UI of Higherlife Foundation: a full photo hero with lime arrow links, a founders block with drifting photos, a programme slider on a dark card, a pinned what-we-do section whose text, photo and underlined list advance with scroll, a media banner that opens from an inset and a pinned impact section where photos crossfade behind stat placeholders, ending in a navy footer.",
};

export default function Page() {
  const v = { ["--kf-sans" as string]: sans.style.fontFamily, ["--kf-serif" as string]: serif.style.fontFamily };
  return (
    <div className={`${sans.variable} ${serif.variable}`} style={v}>
      <Site />
    </div>
  );
}
