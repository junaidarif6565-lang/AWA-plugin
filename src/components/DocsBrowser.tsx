"use client";

import Link from "next/link";
import { BookOpen, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type DocItem = { title: string; slug: string; category: string };

export function DocsBrowser() {
  const [documents, setDocuments] = useState<DocItem[]>([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const params = new URLSearchParams();
        if (query.trim()) params.set("q", query.trim());
        const response = await fetch(`/api/documentation?${params}`, { signal: controller.signal });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not load documentation.");
        setDocuments(data.documentation);
      } catch (reason) {
        if (!controller.signal.aborted) setError(reason instanceof Error ? reason.message : "Could not load documentation.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 140);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [query]);

  const grouped = useMemo(() => documents.reduce<Record<string, DocItem[]>>((groups, doc) => {
    (groups[doc.category] ||= []).push(doc);
    return groups;
  }, {}), [documents]);

  return (
    <div className="docs-browser">
      <aside className="docs-sidebar">
        <div className="docs-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search guides..." aria-label="Search documentation" /></div>
        {loading && <p className="docs-state">Loading guides…</p>}
        {error && <p className="docs-state docs-error">{error}</p>}
        {!loading && !error && Object.entries(grouped).map(([category, docs]) => <div className="docs-group" key={category}><h2>{category}</h2>{docs.map((doc) => <Link key={doc.slug} href={`/documentation/${doc.slug}`}><BookOpen size={15} />{doc.title}</Link>)}</div>)}
        {!loading && !error && documents.length === 0 && <p className="docs-state">No guides match your search.</p>}
      </aside>
      <div className="docs-welcome"><div className="docs-welcome-icon"><BookOpen size={25} /></div><span className="eyebrow">AWA Migration Plugin help center</span><h2>Find your next step.</h2><p>Search our setup, migration, backup, and troubleshooting guides. Select an article from the sidebar to get started.</p><div className="docs-categories"><span>Getting started</span><span>Migration</span><span>Backups</span><span>Troubleshooting</span></div></div>
    </div>
  );
}
