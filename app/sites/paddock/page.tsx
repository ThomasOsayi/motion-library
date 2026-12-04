import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Site from "@/components/sites/paddock/Site";
import "./paddock.css";

const sans = Archivo({ subsets: ["latin"], weight: ["400", "500", "600", "800"], variable: "--pd-sans" });

export const metadata: Metadata = {
  title: "Paddock 41 Car & Social Club | Replica 31",
  description:
    "A fictional car storage and social club in the UI and motion of 363 Car & Social Club: a one-screen hero where every wheel notch or swipe crossfades to the next photo, a neon Explore button that opens a bento dashboard of tiles, and tiles that grow into full detail panels and shrink back.",
};

export default function Page() {
  return (
    <div className={sans.variable}>
      <Site />
    </div>
  );
}
