import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { RefreshToHome } from "@/components/RefreshToHome";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://wpcloneflow.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AWA Migration Plugin — Clone. Migrate. Restore.",
    template: "%s | AWA Migration Plugin",
  },
  description:
    "Move, back up, and restore WordPress websites with a migration workflow built to keep your data intact.",
  openGraph: {
    title: "AWA Migration Plugin — Clone. Migrate. Restore.",
    description: "A clearer way to move your WordPress website.",
    siteName: "AWA Migration Plugin",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top">
        <RefreshToHome />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
