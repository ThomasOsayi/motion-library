import type { Metadata } from "next";
import { Mona_Sans, Spline_Sans_Mono } from "next/font/google";
import Site from "@/components/sites/brockley/Site";
import "./brockley.css";

// The reference self-hosts Mona Sans and Spline Sans Mono; both are on Google Fonts, so the same faces are used here.
const sans = Mona_Sans({ subsets: ["latin"], weight: "variable", variable: "--bk-sans" });
const mono = Spline_Sans_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--bk-mono" });

export const metadata: Metadata = {
  title: "Brockley Valuations | Motion Library replica",
  description:
    "A fictional independent property valuer in the layout and motion of Fox Valuations (foxvaluations.com.au): a hand-drawn hero where a badger trots into a cottage, a living room draws itself stroke by stroke and the badger curls up on the sofa before the headline arrives, then a credentials strip, a scroll-lit statement, photo cards for each valuation type, a director profile with drawn ledger rules and a contact block with a big mono phone number.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
