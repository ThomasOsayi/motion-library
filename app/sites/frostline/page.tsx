import type { Metadata } from "next";
import { Geist_Mono, Space_Grotesk } from "next/font/google";
import Site from "@/components/sites/frostline/Site";
import "./frostline.css";

const mono = Geist_Mono({ subsets: ["latin"], variable: "--fl-mono" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--fl-display" });

export const metadata: Metadata = {
  title: "Frostline | Replica 36",
  description:
    "A fictional passwordless identity company in the UI and motion of kelvinzero.com: an iridescent WebGL silk ribbon behind an animated sign-in demo, a pinned suite showcase where a wire cube shrinks behind crossfading statements and notched glass cards fan out, a pinned sideways track of drawn charts, live product demos (fake vault phish, old way vs passkey race, credential audit with tabs), a glass capsule mega menu and pointer-following footer auras.",
};

export default function Page() {
  return (
    <div className={`${mono.variable} ${display.variable}`}>
      <Site />
    </div>
  );
}
