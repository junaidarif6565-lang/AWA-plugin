import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = { title: "Pricing", description: "AWA Migration Plugin plan information. Pricing is configurable and no unannounced prices are shown." };

const corePrice = process.env.NEXT_PUBLIC_CORE_PRICE;
const proPrice = process.env.NEXT_PUBLIC_PRO_PRICE;

export default function PricingPage() {
  return <>
    <section className="page-hero"><div className="container page-heading"><span className="eyebrow">Straightforward plans</span><h1>Choose the right way to move.</h1><p>We’ll publish plan pricing when it’s confirmed. No surprise numbers or features that aren’t available.</p></div></section>
    <section className="section pricing-section"><div className="container pricing-grid">
      <article className="card price-card"><span className="plan-tag">CORE PLAN</span><h2>AWA Migration Plugin</h2><div className="price">{corePrice || "Pricing to be announced"}{corePrice && <small> / {process.env.NEXT_PUBLIC_PRICE_INTERVAL || "month"}</small>}</div><p className="price-description">Paid access to the AWA Migration Plugin migration toolkit.</p><ul><li><Check size={16} /> Site export and import</li><li><Check size={16} /> Direct site-to-site migration</li><li><Check size={16} /> Managed backups and restore</li><li><Check size={16} /> Migration progress and activity logs</li></ul><Link href="/support" className="btn btn-secondary price-button">Ask about availability <ArrowRight size={16} /></Link></article>
      <article className="card price-card price-pro"><span className="plan-tag">UPCOMING PLAN</span><h2>Pro</h2><div className="price">{proPrice || "Details coming soon"}{proPrice && <small> / {process.env.NEXT_PUBLIC_PRICE_INTERVAL || "month"}</small>}</div><p className="price-description">Pro pricing and included benefits will be announced once finalized.</p><div className="pro-placeholder"><span>01</span><p>Pricing and plan inclusions are configurable when the Pro offering is ready.</p></div><div className="pro-placeholder"><span>02</span><p>No unavailable Pro features are advertised on this page.</p></div><Link href="/support" className="btn btn-primary price-button">Ask a question <ArrowRight size={16} /></Link></article>
    </div><p className="price-footnote">No free plan is offered. Set <code>NEXT_PUBLIC_CORE_PRICE</code> and <code>NEXT_PUBLIC_PRO_PRICE</code> after confirming prices and billing intervals.</p></section>
  </>;
}
