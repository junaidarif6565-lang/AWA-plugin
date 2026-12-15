import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Archive, BarChart3, Database, FileUp, FolderSync, HardDrive, Layers3, RotateCcw, ShieldCheck } from "lucide-react";

export const metadata: Metadata = { title: "Features", description: "Explore verified AWA Migration Plugin migration, backup, import, and restore features." };

const features = [
  { icon: FolderSync, title: "Complete website migration", text: "Move WordPress site files and database content together, or select the components you need for an export." },
  { icon: Database, title: "Database migration", text: "Export and import database tables with serialization-aware URL replacement for WordPress data." },
  { icon: Layers3, title: "Theme migration", text: "Include active themes and child themes in the exported site package." },
  { icon: Layers3, title: "Plugin migration", text: "Bring plugins along with the rest of the selected WordPress files." },
  { icon: HardDrive, title: "Media migration", text: "Bring along the site's uploads and media files as part of the selected migration scope." },
  { icon: Archive, title: "Website export", text: "Create ZIP-based archives with integrity verification, configurable split parts, and full or selective export." },
  { icon: FileUp, title: "Website import", text: "Upload archive parts using chunked uploads, then restore them on a destination WordPress site." },
  { icon: ShieldCheck, title: "Backup before changes", text: "Create managed backups and automatically prepare a safety backup before destructive imports when enabled." },
  { icon: RotateCcw, title: "Restore and rollback", text: "Restore a saved backup or roll back to the safety point if an applied migration needs to be reversed." },
  { icon: BarChart3, title: "Visible migration progress", text: "Follow resumable, background processing and review activity logs and system status in the WordPress admin." },
];

export default function FeaturesPage() {
  return <>
    <section className="page-hero"><div className="container page-heading"><span className="eyebrow">The toolkit</span><h1>Everything your migration needs. Nothing it doesn’t.</h1><p>Thoughtful tools for moving WordPress files and data, with a way to check the work and step back when needed.</p></div></section>
    <section className="section"><div className="container feature-page-grid">{features.map(({ icon: Icon, title, text }, index) => <article className="card feature-detail" key={title}><span className="feature-number">{String(index + 1).padStart(2, "0")}</span><span className="icon-tile"><Icon size={21} /></span><h2>{title}</h2><p>{text}</p></article>)}</div></section>
    <section className="container feature-note"><ShieldCheck size={21} /><p>Features described here reflect AWA Migration Plugin version 1.0.0. Server and hosting limits can affect the time required to migrate a site.</p></section>
    <section className="section"><div className="container feature-bottom"><h2>Want the step-by-step?</h2><p>See how archive and direct migrations work, or browse the setup guides.</p><div className="hero-actions"><Link className="btn btn-primary" href="/how-it-works">How it works <ArrowRight size={16} /></Link><Link className="btn btn-secondary" href="/documentation">Read documentation</Link></div></div></section>
  </>;
}
