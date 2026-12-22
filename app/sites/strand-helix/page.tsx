import type { Metadata } from "next";
import Demo from "@/components/sites/strand-helix/Demo";

export const metadata: Metadata = { title: "strand-helix | Motion Library", description: "Pattern demo: a two-strand 3D helix that comes apart and becomes a pulse as you scroll." };

export default function Page() { return <Demo />; }
