import type { Metadata } from "next";
import Site from "@/components/sites/atelier/Site";
import "./atelier.css";

export const metadata: Metadata = {
  title: "Atelier | Replica 01",
  description: "Scroll-driven luxury automotive site. Replica of forgeautomotive.co.uk's UI and motion with original brand, copy and Unsplash photography.",
};

export default function Page() {
  return <Site />;
}
