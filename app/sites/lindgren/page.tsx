import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import Site from "@/components/sites/lindgren/Site";
import "./lindgren.css";

const sans = Figtree({ subsets: ["latin"], variable: "--lg-sans" });

export const metadata: Metadata = {
  title: "Lindgren Studio | Replica 23",
  description:
    "A fictional contemporary furniture maker in the UI and motion of floema.com: product photos drift along a central line toward the camera in three.js, full-screen collection photos rise from the bottom while one copy area switches, gooey pill navigation, product and enquiry drawers, a centred collection index and a yellow line-drawing footer.",
};

export default function Page() {
  return (
    <div className={sans.variable}>
      <Site />
    </div>
  );
}
