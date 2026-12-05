import type { Metadata } from "next";
import { Fraunces, Figtree } from "next/font/google";
import Site from "@/components/sites/ridgeline/Site";
import "./ridgeline.css";

const serif = Fraunces({ subsets: ["latin"], weight: ["400", "700"], variable: "--rl-serif" });
const sans = Figtree({ subsets: ["latin"], weight: ["400", "500"], variable: "--rl-sans" });

export const metadata: Metadata = {
  title: "Ridgeline Roofing | Motion Library replica",
  description:
    "Fictional roofing contractor rebuilt 1:1 in the UI of Klindworth Roofing: a beige hero with a photo cut by beige roof-line stripes, a pill menu dropping a dark full-screen menu, a statement that brightens word by word, a giant WORK title, project photos that stick and stack, a services slider with progress line, a big KUDOS quote block, badge placeholders and a phone-number call to action.",
};

export default function Page() {
  const v = { ["--rl-serif" as string]: serif.style.fontFamily, ["--rl-sans" as string]: sans.style.fontFamily };
  return (
    <div className={`${serif.variable} ${sans.variable}`} style={v}>
      <Site />
    </div>
  );
}
