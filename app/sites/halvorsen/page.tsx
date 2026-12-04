import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import Site from "@/components/sites/halvorsen/Site";
import "./halvorsen.css";

const serif = Newsreader({ subsets: ["latin"], axes: ["opsz"], style: ["normal", "italic"], variable: "--hv-serif" });
const sans = Inter({ subsets: ["latin"], variable: "--hv-sans" });

export const metadata: Metadata = {
  title: "Halvorsen Museum | Replica 24",
  description:
    "A fictional museum's provenance story in the UI and motion of getty.edu/tracingart: a three.js intro where a riffled wave of paintings gathers and bursts into a drifting field of framed works and a marble bust, then a long scroll story with pinned text steps, a timeline bar, a painting that zooms to fill the screen over a ledger, giant names that trade places, chapter colours, a sprite cloud data view and frosted chapter navigation.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
