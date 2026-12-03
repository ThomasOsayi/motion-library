import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Site from "@/components/sites/kiteframe/Site";
import "./kiteframe.css";

const sans = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--kf-sans" });

export const metadata: Metadata = {
  title: "Kiteframe | Replica 07",
  description:
    "A fictional file-sharing brand's guidelines index in the UI and motion of brand.dropbox.com: a gridded intro card that shrinks into the centre of a colour mosaic while eight tiles fly in from scale 2 along their own vectors, each with a hover illustration.",
};

export default function Page() {
  return (
    <div className={sans.variable}>
      <Site />
    </div>
  );
}
