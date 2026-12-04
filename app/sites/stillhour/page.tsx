import type { Metadata } from "next";
import { Gilda_Display, Hanken_Grotesk } from "next/font/google";
import Site from "@/components/sites/stillhour/Site";
import "./stillhour.css";

const serif = Gilda_Display({ subsets: ["latin"], weight: ["400"], variable: "--sh-serif" });
const sans = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500"], variable: "--sh-sans" });

export const metadata: Metadata = {
  title: "Still Hour Yoga by Maya Lind | Motion Library replica",
  description:
    "A fictional yoga teacher in the UI and motion of Yoga by Nina: a counting seal loader, a stepped serif title that swings up out of its masks, soft gold and smoke glows that breathe and drift against the cursor, a curtain menu, a page that turns black for the classes, a classes window, swelling inspiration words and an in-page curtain transition.",
};

export default function Page() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Site />
    </div>
  );
}
