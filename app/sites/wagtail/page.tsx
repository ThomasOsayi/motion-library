import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import Site from "@/components/sites/wagtail/Site";
import "./wagtail.css";

const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "900"], variable: "--wg-sans" });
const serif = Newsreader({ subsets: ["latin"], weight: ["300", "400"], variable: "--wg-serif" });

export const metadata: Metadata = {
  title: "Wagtail Animal Clinic | Motion Library replica",
  description:
    "A fictional neighbourhood vet in the UI and motion of Kindred Pet Care: a giant +Wagtail wordmark over a full-bleed photo backdrop that goes out of focus as frosted service cards scroll over it, serif lines that rise from masks, staggered value cards with line drawings, floating team portraits, a cat that walks in and a parallax sign-off.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${serif.variable}`}>
      <Site />
    </div>
  );
}
