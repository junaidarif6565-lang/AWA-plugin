"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DocArticle, type DocArticleData } from "@/components/DocArticle";

export function DocumentationArticle({ slug }: { slug: string }) {
  const [doc, setDoc] = useState<DocArticleData | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/documentation/${encodeURIComponent(slug)}`, { signal: controller.signal })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Article not found.");
        setDoc(data.documentation);
      })
      .catch((reason: unknown) => { if (!controller.signal.aborted) setError(reason instanceof Error ? reason.message : "Article could not be loaded."); });
    return () => controller.abort();
  }, [slug]);
  if (error) return <section className="section container docs-error-page"><h1>We couldn’t open that guide.</h1><p>{error}</p><Link className="btn btn-primary" href="/documentation">Browse documentation</Link></section>;
  if (!doc) return <section className="section container docs-loading">Loading guide…</section>;
  return <section className="doc-detail-section"><div className="container doc-detail-layout"><DocArticle doc={doc} /><aside className="doc-help-card"><strong>Still stuck?</strong><p>Send us a note and tell us where you got stuck.</p><Link href="/support">Contact support →</Link></aside></div></section>;
}
