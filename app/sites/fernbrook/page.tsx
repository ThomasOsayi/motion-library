import type { Metadata } from "next";
import { Epilogue, Inter, Fraunces } from "next/font/google";
import Site from "@/components/sites/fernbrook/Site";
import "./fernbrook.css";

const disp = Epilogue({ subsets: ["latin"], weight: ["300", "400"], variable: "--fb-disp" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--fb-sans" });
const serif = Fraunces({ subsets: ["latin"], weight: ["500"], variable: "--fb-serif" });

export const metadata: Metadata = {
  title: "Fernbrook Landscapes | Motion Library replica",
  description:
    "Fictional landscape and pool builder rebuilt 1:1 in the UI of Cedar Springs Landscapes: a frosted glass side rail fixed over the page with burger, scroll cue and socials, full-bleed photo heroes in light display type, a clipped intro photo, a full-screen featured project slider with dash progress, a hand-drawn site plan that draws itself on scroll and a fixed footer revealed under the page.",
};

export default function Page() {
  const v = { ["--fb-disp" as string]: disp.style.fontFamily, ["--fb-sans" as string]: sans.style.fontFamily, ["--fb-serif" as string]: serif.style.fontFamily };
  return (
    <div className={`${disp.variable} ${sans.variable} ${serif.variable}`} style={v}>
      <Site />
    </div>
  );
}
