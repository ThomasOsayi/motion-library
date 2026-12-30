import type { Metadata } from "next";
import { Figtree, Forum } from "next/font/google";
import Site from "@/components/sites/junebright/Site";
import "./junebright.css";

// The reference self-hosts Figtree (variable, 300 to 900) and Forum; both are free on Google Fonts, so no substitution.
const sans = Figtree({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800"], variable: "--jb-sans" });
const serif = Forum({ subsets: ["latin"], weight: "400", variable: "--jb-serif" });

export const metadata: Metadata = {
  title: "June Bright | Motion Library replica",
  description:
    "A fictional retired teacher turned author and speaker in the layout and motion of dawnsaunders.com: a gold page with a giant lowercase first name behind a cut-out portrait in a black dome, a sunrise loader, pointer-lit half suns, two big book panels, a classroom banner, a spine carousel of sample reviews, letters, an FAQ and a Start fresh sign-off over a gold half sun.",
};

export default function Page() {
  return (
    <div className={`${sans.variable} ${serif.variable}`}>
      <Site />
    </div>
  );
}
