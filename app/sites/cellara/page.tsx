import type { Metadata } from "next";
import { Newsreader, Figtree } from "next/font/google";
import Site from "@/components/sites/cellara/Site";
import "./cellara.css";

// Concrettem (display serif) -> Newsreader; Season Sans (text) -> Figtree.
const serif = Newsreader({ subsets: ["latin"], weight: ["300", "400"], variable: "--cl-serif" });
const sans = Figtree({ subsets: ["latin"], weight: ["400", "500"], variable: "--cl-sans" });

export const metadata: Metadata = {
  title: "Cellara Biologics | Motion Library replica",
  description:
    "A fictional biologics developer in the layout and motion of Polpharma Biologics (polpharmabiologics.com): a shape-merge loader, a hero of real-time glass bubbles, a scroll-scrubbed glass film inside a diamond that grows past the screen, a white sheet whose shape flies into a giant squircle while 'We know' shrinks into a column and its words ink in, a pinned helix of capped tubes with a progress ring and step pager, a glass circle and squircle that part, a pinned lifecycle list, a pipeline table, team and insight rails and a footer uncovered under the page.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
