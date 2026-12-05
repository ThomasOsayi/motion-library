import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import Site from "@/components/sites/meetwell/Site";
import "./meetwell.css";

const disp = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700"], variable: "--mw-disp" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--mw-sans" });

export const metadata: Metadata = {
  title: "Meetwell | Motion Library replica",
  description:
    "Fictional scheduling product rebuilt 1:1 in the UI of Cal.com: a calm grey SaaS page with a floating pill nav, a headline holding inline chips (a photo, a booking card and a ticking clock), a working booking widget in a browser frame that tilts up into place, auto-advancing step tabs with progress bars, an insights dashboard with a filling ring, a feature bento, an integrations hub whose lines draw in, tilted enterprise cards and a footer wordmark filled with a sliding photo.",
};

export default function Page() {
  const v = { ["--mw-disp" as string]: disp.style.fontFamily, ["--mw-sans" as string]: sans.style.fontFamily };
  return (
    <div className={`${disp.variable} ${sans.variable}`} style={v}>
      <Site />
    </div>
  );
}
