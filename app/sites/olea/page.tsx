import type { Metadata } from "next";
import { Gloock, Inter_Tight } from "next/font/google";
import Site from "@/components/sites/olea/Site";
import "./olea.css";

const serif = Gloock({ subsets: ["latin"], weight: "400", variable: "--ol-serif" });
const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500"], variable: "--ol-sans" });

export const metadata: Metadata = {
  title: "Casa Olea, boutique apartments in Porto | Replica 35",
  description:
    "A fictional set of short-stay apartments in the UI and motion of Casa Momo: a split CASA / OLEA title that drifts apart over a warm interior, big grotesk statements that fill word by word, a pinned room view that changes photo and labels, a two-speed apartment grid with a listing sheet, a line-drawn arched window and a cream host note.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
