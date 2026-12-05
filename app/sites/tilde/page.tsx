import type { Metadata } from "next";
import { Playfair_Display, Outfit, Michroma } from "next/font/google";
import Site from "@/components/sites/tilde/Site";
import "./tilde.css";

const serif = Playfair_Display({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--tl-serif" });
const sans = Outfit({ subsets: ["latin"], weight: ["400", "500"], variable: "--tl-sans" });
const wide = Michroma({ subsets: ["latin"], weight: ["400"], variable: "--tl-wide" });

export const metadata: Metadata = {
  title: "Tilde Nails | Motion Library replica",
  description:
    "Fictional press-on nail store rebuilt 1:1 in the UI of Switch Nails: a deep green Shopify-style storefront with announcement bars, a crossfading hero slideshow, product carousels whose cards swap photos on hover with wishlist hearts and add-to-cart feedback, campaign banners with parallax, a shoppable video row, a story block with USP strip, a wide wordmark footer and a welcome-gift quiz popup.",
};

export default function Page() {
  const v = { ["--tl-serif" as string]: serif.style.fontFamily, ["--tl-sans" as string]: sans.style.fontFamily, ["--tl-wide" as string]: wide.style.fontFamily };
  return (
    <div className={`${serif.variable} ${sans.variable} ${wide.variable}`} style={v}>
      <Site />
    </div>
  );
}
