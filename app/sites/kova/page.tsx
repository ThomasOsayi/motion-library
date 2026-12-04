import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import Site from "@/components/sites/kova/Site";
import "./kova.css";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--kv-sans" });

export const metadata: Metadata = {
  title: "Kova | Replica 16",
  description:
    "A fictional money app in the UI and motion of jeton.com: coral hero with floating discs and rising letters, cards that gather around a sticky headline, words that stack one by one, account cards that collapse into an app screen, a phone rising through a 3D-style scene, a token pile with circle physics and a white wedge that flips the headline colour.",
};

export default function Page() {
  return (
    <div className={sans.variable}>
      <Site />
    </div>
  );
}
