import type { Metadata } from "next";
import { Fira_Sans } from "next/font/google";
import Site from "@/components/sites/nook/Site";
import "./nook.css";

const display = Fira_Sans({ subsets: ["latin"], weight: ["400", "500", "700", "800", "900"], variable: "--nk-font" });

export const metadata: Metadata = {
  title: "Nook 24 | Replica 11",
  description:
    "A fictional 24/7 self-service snack kiosk franchise in the UI and motion of grabandgo.pt: a layered illustrated street that drifts apart and pushes in on scroll, headline lines swinging through 3D, a cup that rises with products popping out, sloped orange sections, a sticky three-step stage and a sunset support stage.",
};

export default function Page() {
  return (
    <div className={display.variable}>
      <Site />
    </div>
  );
}
