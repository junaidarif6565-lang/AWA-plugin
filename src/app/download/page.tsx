import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, FileArchive, Info } from "lucide-react";

export const metadata: Metadata = { title: "Download", description: "AWA Migration Plugin download information, system requirements, and installation guide." };

export default function DownloadPage() {
  return <>
    <section className="page-hero"><div className="container page-heading"><span className="eyebrow">AWA Migration Plugin 1.0.0</span><h1>Everything starts with one install.</h1><p>Get the WordPress migration plugin and follow the setup steps to prepare your first move.</p></div></section>
    <section className="section download-section"><div className="container download-grid">
      <div className="card download-card"><div className="download-icon"><FileArchive size={27} /></div><span className="plan-tag">CURRENT RELEASE</span><h2>AWA Migration Plugin</h2><p>Export and import WordPress sites, migrate directly between sites, and manage backup and restore points.</p><div className="version-row"><span>Version</span><strong>1.0.0</strong><span>Requires</span><strong>WordPress 6.0 · PHP 8.1</strong></div>
        <div className="notice notice-error download-unavailable" role="status"><Info size={17} /><span>Plugin downloads are temporarily paused. Please check back later.</span></div>
      </div>
      <div className="install-card"><span className="eyebrow">Installation</span><h2>Up and running in a few steps.</h2><ol><li><span>1</span><div><strong>Get the plugin ZIP</strong><p>Download the official package when available.</p></div></li><li><span>2</span><div><strong>Upload in WordPress</strong><p>Go to Plugins → Add New Plugin → Upload Plugin.</p></div></li><li><span>3</span><div><strong>Activate and check status</strong><p>Activate AWA Migration Plugin and review System Status.</p></div></li></ol><div className="compatibility"><CheckCircle2 size={17} /><p><strong>Compatibility</strong><br />WordPress 6.0 or later · PHP 8.1 or later</p></div></div>
    </div></section>
    <section className="container download-footnote"><Info size={17} /><p>Release ZIP links are supplied through server-only configuration and are never fabricated. Need help installing? <Link href="/documentation/installation">Read the installation guide.</Link></p></section>
  </>;
}
