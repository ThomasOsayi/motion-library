import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Site from "@/components/sites/thinkwell/Site";
import "./thinkwell.css";

const sans = Inter({ subsets: ["latin"], variable: "--tw-sans" });

export const metadata: Metadata = {
  title: "Thinkwell | Replica 30",
  description:
    "A fictional consumer research company in the UI and motion of mindmarket.com: a drawn-on preloader mark, a sticky hero that darkens as a cream panel rises over it, a fat green ribbon that draws itself down the page with scroll, an original cast of rigged SVG characters that idle, watch the pointer and react to hover, clicks and scroll, a peeking pop-up fan, tilted stacking stat cards and velocity logo rails.",
};

export default function Page() {
  return (
    <div className={sans.variable}>
      <Site />
    </div>
  );
}
