import type { Metadata } from "next";
import { Mouse_Memoirs, Modak } from "next/font/google";
import Site from "@/components/sites/chomp/Site";
import "./chomp.css";

const tall = Mouse_Memoirs({ subsets: ["latin"], weight: ["400"], variable: "--ch-tall" });
const fat = Modak({ subsets: ["latin"], weight: ["400"], variable: "--ch-fat" });

export const metadata: Metadata = {
  title: "Chomp Burgers | Motion Library replica",
  description:
    "Fictional smash burger shop rebuilt 1:1 in the UI and motion of CRAV: giant condensed headlines with a googly-eyed drawn burger, bouncing sticker tags, a fan of photo cards, wavy red and yellow bands, floating ingredients, a dashed delivery route with a plane following it on scroll and a fat wordmark footer.",
};

export default function Page() {
  const v = { ["--ch-tall" as string]: tall.style.fontFamily, ["--ch-fat" as string]: fat.style.fontFamily };
  return (
    <div className={`${tall.variable} ${fat.variable}`} style={v}>
      <Site />
    </div>
  );
}
