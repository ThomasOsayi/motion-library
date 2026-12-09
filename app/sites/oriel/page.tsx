import type { Metadata } from "next";
import { Archivo, Courier_Prime } from "next/font/google";
import Site from "@/components/sites/oriel/Site";
import "./oriel.css";

// closest free matches: Univers LT 55 Roman (everything) -> Archivo, Century Schoolbook Monospace (figure captions, footer title) -> Courier Prime
const sans = Archivo({ subsets: ["latin"], weight: ["400"], variable: "--or-sans-f" });
const mono = Courier_Prime({ subsets: ["latin"], weight: ["400"], variable: "--or-mono-f" });

export const metadata: Metadata = {
  title: "Oriel Clay | Motion Library replica",
  description:
    "A fictional hand-built ceramics studio in the UI and motion of Ōmbia Studio: a hairline drawn across the screen, eight numbered prints that scatter in pair by pair, then the page assembling out of the centre (framed photo, column rules, vertical wordmark panels), a one-screen grid with a corner-to-corner placeholder line in the frame, hover-reveal View links, underline nav, fade page transitions, a sticky vertical Archive title and a centred mobile menu.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
