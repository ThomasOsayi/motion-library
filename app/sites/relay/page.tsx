import type { Metadata } from "next";
import { Inter_Tight, Instrument_Serif, Imperial_Script, Inter } from "next/font/google";
import Site from "@/components/sites/relay/Site";
import "./relay.css";

const sans = Inter_Tight({ subsets: ["latin"], weight: ["600", "700"], variable: "--rl-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--rl-serif" });
const script = Imperial_Script({ subsets: ["latin"], weight: "400", variable: "--rl-script" });
const ui = Inter({ subsets: ["latin"], variable: "--rl-ui" });

export const metadata: Metadata = {
  title: "Relay Editions, Winter '26 | Replica 25",
  description:
    "A fictional commerce platform's seasonal release in the UI and motion of Shopify Editions Winter '26: public-domain Renaissance paintings cut out and collaged with modern props, a cursor-parallax hero whose reaching figures burn open into a starry sky, a title that flies into a chapter rail, twelve collage chapter openers, torn-paper sections and live animated product dashboards.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${serif.variable} ${script.variable} ${ui.variable}`}>
      <Site />
    </div>
  );
}
