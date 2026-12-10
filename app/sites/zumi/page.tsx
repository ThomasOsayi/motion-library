import type { Metadata } from "next";
import { Hanken_Grotesk, Bagel_Fat_One } from "next/font/google";
import Site from "@/components/sites/zumi/Site";
import "./zumi.css";

// closest free matches: Neue Montreal 2020 (Light / Book) -> Hanken Grotesk 300 / 400;
// the wordmark is original lettering set in Bagel Fat One
const sans = Hanken_Grotesk({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--zm-sans-f" });
const logo = Bagel_Fat_One({ subsets: ["latin"], weight: ["400"], variable: "--zm-logo-f" });

export const metadata: Metadata = {
  title: "Zumi Mate, sparkling yerba mate | Motion Library replica",
  description:
    "A fictional organic sparkling yerba mate in the layout and motion of Mana Yerba Maté: a three.js can with a code-painted label that tumbles down the page, a giant wheel of original flat sticker scenes that swings round when you change flavour, a pill that stretches into the next flavour name, a pinned ferris wheel of benefit cards, rainbow letter titles, a product loop, curved type, parallax photos and a footer runner game.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${logo.variable}`}>
      <Site />
    </div>
  );
}
