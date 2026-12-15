"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NewsletterForm } from "@/components/NewsletterForm";
import { Brand } from "@/components/Brand";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Brand light />
          <p>Move WordPress sites with confidence.<br />Clone. Migrate. Restore.</p>
        </div>
        <div className="footer-links">
          <div><h3>Product</h3><Link href="/features">Features</Link><Link href="/pricing">Pricing</Link></div>
          <div><h3>Resources</h3><Link href="/documentation">Documentation</Link><Link href="/how-it-works">How it works</Link><Link href="/support">Support</Link></div>
        </div>
        <div className="footer-newsletter">
          <h3>Product notes, occasionally.</h3>
          <p>Get release updates and practical migration tips.</p>
          <NewsletterForm compact />
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} AWA Migration Plugin. Built for the open web.</span>
        <Link href="#top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top <ArrowUpRight size={14} /></Link>
      </div>
    </footer>
  );
}
