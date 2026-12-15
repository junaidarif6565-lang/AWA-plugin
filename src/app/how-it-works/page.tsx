import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, CircleDot, Download, PackageCheck, Upload } from "lucide-react";

export const metadata: Metadata = { title: "How it works", description: "A simple guide to exporting, migrating, and restoring a WordPress website with AWA Migration Plugin." };

const flow = [
  { icon: Download, title: "Install AWA Migration Plugin", text: "Add the plugin to your source WordPress website, activate it, and check System Status before you begin." },
  { icon: PackageCheck, title: "Export your website", text: "Create a full or selective backup archive, or choose the direct site-to-site migration option." },
  { icon: Upload, title: "Install on the destination", text: "For an archive migration, activate AWA Migration Plugin on the destination website and open the Import screen." },
  { icon: Check, title: "Import and restore", text: "Upload the archive or establish the direct connection, then follow progress through to completion." },
];

export default function HowItWorksPage() {
  return <>
    <section className="page-hero"><div className="container page-heading"><span className="eyebrow">Four clear steps</span><h1>From first export to fresh start.</h1><p>Keep the migration process in view, whether you prefer a portable archive or a direct connection between sites.</p></div></section>
    <section className="section"><div className="container process-layout"><div className="process-line" />{flow.map(({ icon: Icon, title, text }, i) => <article className="process-step" key={title}><div className="process-index"><span>0{i + 1}</span><Icon size={22} /></div><div><span className="eyebrow">Step 0{i + 1}</span><h2>{title}</h2><p>{text}</p></div></article>)}</div></section>
    <section className="container migration-choice"><div className="choice-card"><CircleDot size={22} /><h3>Archive workflow</h3><p>Export, download, and upload the package yourself.</p></div><div className="choice-or">OR</div><div className="choice-card"><CircleDot size={22} /><h3>Direct migration</h3><p>Connect the two sites using a temporary, expiring code.</p></div></section>
    <section className="section"><div className="container feature-bottom"><h2>Ready when you are.</h2><p>Check plugin requirements and find the installation steps in our documentation.</p><div className="hero-actions"><Link href="/documentation/installation" className="btn btn-secondary">Installation guide</Link></div></div></section>
  </>;
}
