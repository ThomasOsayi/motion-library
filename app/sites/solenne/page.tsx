import type { Metadata } from "next";
import { Newsreader, Figtree } from "next/font/google";
import Site from "@/components/sites/solenne/Site";
import "./solenne.css";

const serif = Newsreader({ subsets: ["latin"], weight: ["300", "400"], variable: "--sl-serif" });
const sans = Figtree({ subsets: ["latin"], weight: ["400", "500"], variable: "--sl-sans" });

export const metadata: Metadata = {
  title: "Solenne Clinic | Motion Library replica",
  description:
    "Fictional mental wellness clinic rebuilt 1:1 in the UI of Klearmind Clinics: a warm white and orange clinic site with a flower photo card that unclips, a gradient sun rising behind a statement, a cream care panel, sticky stacking step cards, an arc of photo tiles that swings open around a headline, an environment grid, an FAQ accordion and a giant serif wordmark with a flower rising through it.",
};

export default function Page() {
  const v = { ["--sl-serif" as string]: serif.style.fontFamily, ["--sl-sans" as string]: sans.style.fontFamily };
  return (
    <div className={`${serif.variable} ${sans.variable}`} style={v}>
      <Site />
    </div>
  );
}
