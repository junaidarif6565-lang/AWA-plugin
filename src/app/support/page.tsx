import type { Metadata } from "next";
import { Clock3, LifeBuoy, Mail } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = { title: "Support", description: "Contact AWA Migration Plugin support or find answers to common migration questions." };

export default function SupportPage() {
  return <>
    <section className="page-hero"><div className="container page-heading"><span className="eyebrow">Here to help</span><h1>Let’s get your site moving.</h1><p>Tell us what you’re working on and where you ran into trouble. Our support form sends your message securely to our team.</p></div></section>
    <section className="section support-section"><div className="container support-grid">
      <div className="support-info"><div className="support-info-item"><span className="icon-tile"><Mail size={20} /></span><div><h2>Write to us</h2><p>Use the form and include any relevant plugin version and error details.</p></div></div><div className="support-info-item"><span className="icon-tile"><LifeBuoy size={20} /></span><div><h2>Find an answer</h2><p>Browse installation, migration, backup, and troubleshooting guides.</p></div></div><div className="support-info-item"><span className="icon-tile"><Clock3 size={20} /></span><div><h2>Response time</h2><p>We’ll follow up at the email address you provide. No response-time promise is made here.</p></div></div><div className="support-faq"><h3>Before you write</h3><p>Check <a href="/documentation/troubleshooting">Troubleshooting</a> and review the plugin’s Activity Logs for a useful error detail.</p></div></div>
      <div className="card contact-card"><h2>Send us a message</h2><p>All fields are required.</p><ContactForm /></div>
    </div></section>
    <section className="section faq-section"><div className="container"><div className="section-heading"><span className="eyebrow">Quick answers</span><h2>Frequently asked questions.</h2></div><div className="faq-list"><details><summary>Which WordPress and PHP versions are supported? <span>+</span></summary><p>AWA Migration Plugin 1.0.0 requires WordPress 6.0+ and PHP 8.1+.</p></details><details><summary>How can I find migration errors? <span>+</span></summary><p>Open the plugin’s Activity Logs and System Status pages for details about the environment and migration steps.</p></details><details><summary>Can I restore from a safety backup? <span>+</span></summary><p>The plugin supports safety backups and rollback. Review the backup selected before restoring because restore operations affect site data.</p></details></div></div></section>
  </>;
}
