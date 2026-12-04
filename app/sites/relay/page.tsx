import type { Metadata } from "next";
import { Hanken_Grotesk, Instrument_Serif, Imperial_Script, Inter } from "next/font/google";
import Site from "@/components/sites/relay/Site";
import "./relay.css";

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--rl-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--rl-serif" });
const script = Imperial_Script({ subsets: ["latin"], weight: "400", variable: "--rl-script" });
const ui = Inter({ subsets: ["latin"], variable: "--rl-ui" });

export const metadata: Metadata = {
  title: "Relay Editions, Winter '26 | Replica 25",
  description:
    "A fictional commerce platform's seasonal product release in the UI and motion of Shopify Editions Winter '26: a golden-ratio construction grid that draws in around a framed title, a painting that opens out of the frame while the title docks into a chapter rail, full-bleed chapter openers with torn-paper edges, product UI mockups, a spinning constellation of saved prompts and a card and list pattern for every chapter.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${serif.variable} ${script.variable} ${ui.variable}`}>
      <Site />
    </div>
  );
}
