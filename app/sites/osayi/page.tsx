import type { Metadata } from "next";
import "@fontsource/uncut-sans/400.css";
import "@fontsource/uncut-sans/500.css";
import "@fontsource/uncut-sans/600.css";
import Site from "@/components/sites/osayi/Site";
import "./osayi.css";

export const metadata: Metadata = {
  title: "Thomas Osayi | Replica 04",
  description:
    "Thomas Osayi's portfolio in the UI and motion of vandanar.design: ink-in-water hero, liquid ink cursor, rotating title, pinned three.js work reel, champagne dark mode.",
};

/* set page state before first paint, so a dark or Motion-off visit never flashes and the loader covers the page */
const PREPAINT = `(function(){var h=document.documentElement,s=matchMedia("(prefers-reduced-motion: reduce)").matches;
try{var m=localStorage.getItem("osy-motion");if(m!==null)s=m!=="1"}catch(e){}
if(s)h.classList.add("osy-still");
try{if(localStorage.getItem("osy-theme")==="dark")h.classList.add("osy-dark")}catch(e){}
var seen=false;try{seen=sessionStorage.getItem("osy-loaded")==="1"}catch(e){}
if(!s&&!seen)h.classList.add("osy-loading")})();`;

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: PREPAINT }} />
      <Site />
    </>
  );
}
