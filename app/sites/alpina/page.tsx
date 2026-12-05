import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Site from "@/components/sites/alpina/Site";
import "./alpina.css";

const sans = Outfit({ subsets: ["latin"], weight: ["200", "300", "400", "500", "600"], variable: "--ap-sans" });

export const metadata: Metadata = {
  title: "Alpina Dental | Motion Library replica",
  description:
    "Fictional dental clinic rebuilt 1:1 in the UI of Sky Clinics: a mountain-above-the-clouds hero with a blurred-in spaced wordmark, a drifting dot field on a fixed canvas that reacts to scroll, a clinic film that scales up to full size, a glass consultation button, service blocks whose photos unclip and drift, and a sticky world section with a wire globe, a turning destinations wheel and a contact card.",
};

export default function Page() {
  const v = { ["--ap-sans" as string]: sans.style.fontFamily };
  return (
    <div className={sans.variable} style={v}>
      <Site />
    </div>
  );
}
