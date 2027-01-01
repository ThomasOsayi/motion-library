import type { Metadata } from "next";
import Site from "@/components/sites/deeproot/Site";
import "./deeproot.css";

// The reference sets everything in the platform sans (-apple-system, Segoe UI, Helvetica Neue, Arial) at 600 for
// uppercase display lines and the platform monospace for labels, so the replica uses the same stacks.
export const metadata: Metadata = {
  title: "Deeproot Gardens | Motion Library replica",
  description:
    "A fictional garden building and irrigation firm in the invented town of Harrowmere, in the layout and motion of Rapidkert (rapidkert.com): a three.js block of ground filmed as you scroll, whose strata explode apart and settle while chapters, labels and a depth readout ride on it and a real photo grows out of its lawn; a photo that shrinks into a drawing sheet, a flythrough of built work in CSS 3D, and pinned services, process and proof sections over a technical cross-section that builds itself.",
};

export default function Page() {
  return <Site />;
}
