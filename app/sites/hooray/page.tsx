import type { Metadata } from "next";
import { Albert_Sans } from "next/font/google";
import Site from "@/components/sites/hooray/Site";
import "./hooray.css";

// Aeonik on the reference -> Albert Sans (a geometric grotesk with the same open, round build).
const sans = Albert_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--hy-sans" });

export const metadata: Metadata = {
  title: "Hooray | Motion Library replica",
  description:
    "A fictional to-do app's pre-launch page in the layout and motion of Superlist: a coral disc loader, a still life of 3D productivity objects, a dark manifesto whose 3D blocks, sphere and coins rearrange for every point, diagonal section seams, a founders roster with triangle-cut portraits, a 3D post box under the press, a 3D megaphone by the jobs list, and a big red button footer.",
};

export default function Page() {
  return (
    <div className={sans.variable}>
      <Site />
    </div>
  );
}
