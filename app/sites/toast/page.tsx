import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import Site from "@/components/sites/toast/Site";
import "./toast.css";

const sans = Schibsted_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--tt-sans" });

export const metadata: Metadata = {
  title: "Toast Travel Insurance | Motion Library replica",
  description:
    "Fictional travel insurer rebuilt 1:1 in the UI of Butter Insurance: a loud yellow hero with floating postage-stamp photos and a huge get-a-quote link, a press marquee, a coloured review carousel, a pink policy grid of lifting cards, colour fact tiles that pop in, toggle add-ons that swap the photo, blog cards, tabbed FAQ and a dark rounded call-to-action over a yellow footer.",
};

export default function Page() {
  const v = { ["--tt-sans" as string]: sans.style.fontFamily };
  return (
    <div className={sans.variable} style={v}>
      <Site />
    </div>
  );
}
