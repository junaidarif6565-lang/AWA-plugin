import type { Metadata } from "next";
import { DocsBrowser } from "@/components/DocsBrowser";

export const metadata: Metadata = { title: "Documentation", description: "Search the AWA Migration Plugin installation, migration, backup, and troubleshooting guides." };

export default function DocumentationPage() {
  return <><section className="page-hero docs-hero"><div className="container page-heading"><span className="eyebrow">Help center</span><h1>Guides for the whole journey.</h1><p>Get set up, make your move, and find help when you need it.</p></div></section><section className="docs-section"><div className="container"><DocsBrowser /></div></section></>;
}
