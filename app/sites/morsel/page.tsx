import type { Metadata } from "next";
import { Antonio, Inter_Tight } from "next/font/google";
import Site from "@/components/sites/morsel/Site";
import "./morsel.css";

// Reference faces are a private condensed display and a grotesk; Antonio and Inter Tight stand in.
const cond = Antonio({ subsets: ["latin"], weight: ["500", "700"], variable: "--ms-cond" });
const body = Inter_Tight({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--ms-body" });

export const metadata: Metadata = {
  title: "Morsel Chocolate | Motion Library replica",
  description:
    "Fictional Copenhagen chocolate gift shop in the layout and motion of Simply Chocolate: a hide-on-scroll split header with hover mega menus, a photo and product-card hero, a gift box picker whose packshot, giant background words, copy and buy box crossfade with the chosen box while the flavours-in-your-box list below follows it, quantity stepper with a live total, fill-wipe buttons, a product rail that swaps to a lifestyle photo on hover, a sample review strip, a cart drawer and a monthly draw countdown footer.",
};

export default function Page() {
  return (
    <div className={`${cond.variable} ${body.variable}`}>
      <Site />
    </div>
  );
}
