import type { Metadata } from "next";
import { Arimo, Geist_Mono, Noto_Serif, Noto_Serif_Display } from "next/font/google";
import Site from "@/components/sites/margin/Site";
import "./margin.css";

const serif = Noto_Serif_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["wdth"],
  variable: "--mg-serif",
});
const caption = Noto_Serif({ subsets: ["latin"], axes: ["wdth"], variable: "--mg-cap" });
const sans = Arimo({ subsets: ["latin"], weight: ["400", "500", "700"], style: ["normal", "italic"], variable: "--mg-sans" });
const mono = Geist_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--mg-mono" });

export const metadata: Metadata = {
  title: "Margin | Replica 02",
  description:
    "Agent-first CMS marketing site. Replica of content.software's UI and motion: iridescent WebGL backdrop, agent cursors that write the page in, highlighter marks, ASCII tables. Original brand and copy.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${caption.variable} ${sans.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
