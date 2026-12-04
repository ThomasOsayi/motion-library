import type { Metadata } from "next";
import { Newsreader, Figtree, Courier_Prime } from "next/font/google";
import Site from "@/components/sites/kestrel/Site";
import "./kestrel.css";

const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--ks-serif" });
const sans = Figtree({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--ks-sans" });
const mono = Courier_Prime({ subsets: ["latin"], weight: "400", variable: "--ks-mono" });

export const metadata: Metadata = {
  title: "Kestrel Barbers, Chicago | Replica 27",
  description:
    "A fictional Chicago barbershop group in the UI and motion of Rendezvous Barbers: a blood-orange page of giant italic serif headings, a sticky clip thumbnail that a full-bleed photo slides over, a locations grid with drawers, a barber carousel, a phone that tilts through the app features, a journal rail and a black FAQ.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <Site />
    </div>
  );
}
