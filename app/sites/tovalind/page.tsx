import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import Site from "@/components/sites/tovalind/Site";
import "./tovalind.css";

// Monument Grotesk on the reference -> Inter Tight (a tight neo-grotesk that holds up at 20vw).
const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500"], variable: "--tl-sans" });

export const metadata: Metadata = {
  title: "Tova Lind | Motion Library replica",
  description:
    "A fictional commercials director's showreel in the layout and motion of Ali Ali (alitwotimes.com): a 20vw lowercase name on warm paper under animated grain, a 12-column collage of film tiles that rise in and reveal their titles on hover, a producer roster accordion, and Bio and Contact pages where the tone flips and the name glides across.",
};

export default function Page() {
  return (
    <div className={sans.variable}>
      <Site />
    </div>
  );
}
