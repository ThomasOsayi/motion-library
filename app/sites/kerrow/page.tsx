import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import Site from "@/components/sites/kerrow/Site";
import "./kerrow.css";

// closest free match to the reference's variable neo-grotesk (weights 530 and 650 via the variable axis)
const sans = Inter_Tight({ subsets: ["latin"], variable: "--kr-sans" });

export const metadata: Metadata = {
  title: "Kerrow Architecture | Motion Library replica",
  description:
    "A fictional coastal residential architecture practice in the UI and motion of OH Architecture: a black loader whose monogram rolls up, a sticky full-bleed featured-project hero whose exterior drifts up and peels away on hover to show the interior, a big grotesk wordmark with comma-separated links, black pill buttons with rolling labels, an offset project grid, a process list, a sample client note, a full-screen drop menu and a right-hand project enquiry drawer with an eight-step form.",
};

export default function Page() {
  return (
    <div className={sans.variable}>
      <Site />
    </div>
  );
}
