import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight, ArrowUpRight, Check, Database, FileArchive, FolderSync,
  HardDrive, Layers3, LockKeyhole, Play, ShieldCheck,
} from "lucide-react";

const highlights = [
  { icon: FileArchive, title: "Complete site packages", text: "Bundle the files and database your move needs in a verified archive." },
  { icon: Database, title: "Database-aware moves", text: "Move WordPress data with serialization-aware URL replacement." },
  { icon: FolderSync, title: "Two ways to migrate", text: "Work with an export archive or connect sites directly." },
  { icon: ShieldCheck, title: "A safer way back", text: "Create safety backups before applying changes and roll back when needed." },
  { icon: HardDrive, title: "Built for real hosting", text: "Chunked processing and resumable sessions help on limited hosts." },
  { icon: LockKeyhole, title: "Thoughtful security", text: "Signed requests, expiring connection codes, and protected archive storage." },
];

const steps = [
  ["01", "Install AWA Migration Plugin", "Add the plugin to your source WordPress site and check System Status."],
  ["02", "Export your website", "Create a full or selective archive, or choose a direct site-to-site move."],
  ["03", "Prepare the destination", "Install AWA Migration Plugin on the destination site for archive imports."],
  ["04", "Import and restore", "Follow progress as your files and database are brought across."],
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-orb hero-orb-one" /><div className="hero-orb hero-orb-two" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="live-dot" /> WORDPRESS MIGRATION, MADE CLEAR</div>
            <h1>Move Your WordPress Website <span>Without the Headaches.</span></h1>
            <p>Clone, migrate, back up, and restore your site with a workflow that respects your data and your time.</p>
            <div className="hero-actions">
              <Link className="btn btn-secondary" href="/features"><Play size={15} /> Explore features</Link>
            </div>
            <div className="hero-proof"><span className="proof-check"><Check size={14} /></span> WordPress 6.0+ <i /> PHP 8.1+ <i /> Archive or direct transfer</div>
          </div>
          <div className="product-wrap" aria-label="AWA Migration Plugin dashboard preview">
            <div className="product-glow" />
            <div className="product-window">
              <div className="window-top"><div className="window-dots"><b /><b /><b /></div><span>wp-admin / cloneflow</span><div className="window-avatar">C</div></div>
              <div className="dash-layout">
                <aside className="dash-sidebar"><div className="dash-logo"><span>↗</span> AWA Migration</div><div className="dash-nav active">◈ <small>Overview</small></div><div className="dash-nav">⇧ <small>Export</small></div><div className="dash-nav">⇩ <small>Import</small></div><div className="dash-nav">▧ <small>Backups</small></div><div className="dash-nav">⚙ <small>Settings</small></div><div className="dash-sidebar-bottom">● &nbsp; Migration workspace</div></aside>
                <div className="dash-content">
                  <div className="dash-heading"><div><small>MIGRATION WORKSPACE</small><h3>Your site, ready to move</h3></div><span className="dash-status"><b /> Status overview</span></div>
                  <div className="dash-card dash-progress"><div className="progress-top"><div><span className="dash-label">WORKFLOW PREVIEW</span><h4>Archive migration</h4></div><span className="workflow-badge">Export → Import</span></div><div className="progress-steps"><span>01 &nbsp; Prepare export</span><span>02 &nbsp; Transfer archive</span><span>03 &nbsp; Restore on destination</span></div></div>
                  <div className="dash-stats"><div className="dash-card"><span className="dash-label">MIGRATION METHODS</span><strong>Archive · Direct</strong><small>Choose the workflow that fits</small></div><div className="dash-card"><span className="dash-label">SAFETY TOOLS</span><strong>Backup · Restore</strong><small>Available from WordPress admin</small></div></div>
                  <div className="dash-card dash-activity"><span className="dash-label">ACTIVITY LOG</span><div><span className="activity-icon">✓</span><p><strong>Follow each migration step</strong><small>Progress and status stay visible</small></p></div></div>
                </div>
              </div>
            </div>
            <div className="float-chip chip-top"><span>✓</span> Archive integrity checks</div>
            <div className="float-chip chip-bottom"><span className="chip-shield"><ShieldCheck size={17} /></span> Safety backup option</div>
          </div>
        </div>
        <div className="hero-bottom container"><span>BUILT FOR THE WAY WORDPRESS WORKS</span><div><b>DATABASES</b><i /><b>THEMES & PLUGINS</b><i /><b>MEDIA LIBRARIES</b><i /><b>WORDPRESS SITES</b></div></div>
      </section>

      <section className="section" id="features">
        <div className="container">
          <div className="section-heading"><span className="eyebrow">Move with confidence</span><h2>The essentials, handled thoughtfully.</h2><p>From the first export to the final restore, the details that protect a WordPress move are built into the workflow.</p></div>
          <div className="grid home-feature-grid">
            {highlights.map(({ icon: Icon, title, text }) => <article className="card home-feature" key={title}><span className="icon-tile"><Icon size={21} /></span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div className="center-link"><Link className="text-link" href="/features">Explore every feature <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="section workflow-section">
        <div className="container workflow-grid">
          <div className="workflow-intro"><span className="eyebrow">How it works</span><h2>A good move has a clear next step.</h2><p>Use a portable archive or migrate directly between two WordPress sites. AWA Migration Plugin keeps the process visible from start to finish.</p><Link className="btn btn-secondary" href="/how-it-works">See the workflow <ArrowUpRight size={16} /></Link></div>
          <div className="step-list">{steps.map(([number, title, text]) => <article key={number} className="step-row"><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowRight size={17} /></article>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container trust-grid">
          <div className="trust-visual">
            <Image
              className="trust-visual-image"
              src="/awa-cloud-connections.svg"
              alt="AWA Migration Plugin connected with cloud storage, files, backups, and WordPress sites"
              width={720}
              height={460}
            />
          </div>
          <div className="trust-copy"><span className="eyebrow">Built for the details</span><h2>More than moving files from A to B.</h2><p>WordPress stores more than plain text. AWA Migration Plugin handles serialized data and site URLs with care, and gives you a safety point before changes are applied.</p><ul><li><Check size={16} /> Serialization-aware database replacement</li><li><Check size={16} /> Chunked, resumable migration steps</li><li><Check size={16} /> Verified backups and rollback support</li></ul><Link className="text-link" href="/features">See how it works <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="section migration-flow-section" aria-label="AWA migration workflow illustration">
        <div className="container">
          <Image
            className="migration-flow-image"
            src="/awa-migration-flow.svg"
            alt="AWA Migration Plugin moving a WordPress site from the source through a verified archive to the destination"
            width={1440}
            height={590}
          />
        </div>
      </section>

      <section className="section faq-section">
        <div className="container"><div className="section-heading"><span className="eyebrow">A few good questions</span><h2>Before you make your move.</h2></div>
          <div className="faq-list">
            <details><summary>What does AWA Migration Plugin move? <span>+</span></summary><p>It can migrate WordPress files and database content, including themes, plugins, and media in the selected export scope.</p></details>
            <details><summary>Can I move a site without downloading an archive? <span>+</span></summary><p>Yes. The plugin supports direct site-to-site migration using a temporary connection code. The archive export/import workflow is also available.</p></details>
            <details><summary>What happens if I need to undo a migration? <span>+</span></summary><p>When safety backups are enabled, AWA Migration Plugin creates a backup before applying changes and provides rollback support.</p></details>
            <details><summary>What are the requirements? <span>+</span></summary><p>AWA Migration Plugin 1.0.0 requires WordPress 6.0 or later and PHP 8.1 or later.</p></details>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container trust-grid restore-feature-grid">
          <Image
            className="restore-points-image"
            src="/awa-restore-points.svg"
            alt="AWA Migration Plugin restore points with verified backups ready to roll back"
            width={720}
            height={500}
          />
          <div className="trust-copy">
            <span className="eyebrow">A safer way back</span>
            <h2>Easily Restore Backups from Recovery Points (1-Click Rollback)</h2>
            <p>Create a restore point before a migration and have a clear way back if something does not go as planned.</p>
            <p>Review your available backups and restore a known-good version from your WordPress workflow.</p>
            <ul>
              <li><Check size={16} /> Safety backups before applying changes</li>
              <li><Check size={16} /> Recovery points ready when you need them</li>
              <li><Check size={16} /> Clear progress through each restore step</li>
            </ul>
            <Link className="text-link" href="/features">Explore backup and restore features <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="container final-cta"><div><div className="cta-mark"><Layers3 size={24} /></div><h2>Ready to plan your next move?</h2><p>Explore the workflow and learn how AWA Migration Plugin can help.</p><div className="hero-actions"><Link href="/documentation" className="cta-doc-link">Read the docs <ArrowUpRight size={15} /></Link></div></div><div className="cta-decoration"><div /><div /><div /></div></section>
    </>
  );
}
