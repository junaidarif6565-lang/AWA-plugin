"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, Download, Mail, MessageSquare, Plus, Save, Trash2, Users } from "lucide-react";

type Stats = { contacts: number; subscribers: number; downloads: number; articles: number };
type ContactItem = { _id: string; name: string; email: string; subject: string; message: string; createdAt: string };
type Subscriber = { _id: string; email: string; status: string; subscribedAt: string };
type Article = { _id: string; title: string; slug: string; category: string; content: string; published: boolean };
type Tab = "overview" | "contacts" | "newsletter" | "documentation";
type ArticleForm = Omit<Article, "_id">;

const emptyArticle: ArticleForm = { title: "", slug: "", category: "Getting started", content: "", published: true };

export default function AdminDashboardPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("overview");
  const [stats, setStats] = useState<Stats | null>(null);
  const [contacts, setContacts] = useState<ContactItem[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [article, setArticle] = useState<ArticleForm>(emptyArticle);
  const [editingId, setEditingId] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);

  const request = useCallback(async (url: string, init?: RequestInit) => {
    const response = await fetch(url, init);
    const data = await response.json();
    if (response.status === 401) { router.replace("/admin/login"); throw new Error("Please sign in again."); }
    if (!response.ok) throw new Error(data.error || "Request failed.");
    return data;
  }, [router]);

  const load = useCallback(async () => {
    setLoading(true);
    setNotice("");
    try {
      if (tab === "overview") setStats(await request("/api/admin/overview"));
      if (tab === "contacts") setContacts((await request("/api/admin/contacts")).contacts);
      if (tab === "newsletter") setSubscribers((await request("/api/admin/newsletter")).subscribers);
      if (tab === "documentation") setArticles((await request("/api/admin/documentation")).documentation);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not load dashboard data.");
    } finally { setLoading(false); }
  }, [request, tab]);

  useEffect(() => { void load(); }, [load]);

  const logout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  };

  const deleteContact = async (id: string) => {
    if (!window.confirm("Delete this contact message?")) return;
    try { await request(`/api/admin/contacts/${id}`, { method: "DELETE" }); await load(); }
    catch (error) { setNotice(error instanceof Error ? error.message : "Could not delete message."); }
  };

  const editArticle = (item: Article) => {
    setEditingId(item._id);
    setArticle({ title: item.title, slug: item.slug, category: item.category, content: item.content, published: item.published });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const saveArticle = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice("");
    const endpoint = editingId ? `/api/admin/documentation/${editingId}` : "/api/admin/documentation";
    try {
      await request(endpoint, { method: editingId ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(article) });
      setArticle(emptyArticle);
      setEditingId("");
      setNotice("Documentation article saved.");
      await load();
    } catch (error) { setNotice(error instanceof Error ? error.message : "Could not save article."); }
  };

  const deleteArticle = async (id: string) => {
    if (!window.confirm("Delete this documentation article?")) return;
    try { await request(`/api/admin/documentation/${id}`, { method: "DELETE" }); await load(); }
    catch (error) { setNotice(error instanceof Error ? error.message : "Could not delete article."); }
  };

  const tabs: { id: Tab; label: string; icon: typeof MessageSquare }[] = [
    { id: "overview", label: "Overview", icon: BookOpen },
    { id: "contacts", label: "Messages", icon: MessageSquare },
    { id: "newsletter", label: "Subscribers", icon: Users },
    { id: "documentation", label: "Documentation", icon: BookOpen },
  ];

  return <section className="admin-section"><div className="container admin-container">
    <div className="admin-heading"><div><span className="eyebrow">AWA Migration Plugin</span><h1>Admin dashboard</h1><p>Manage website enquiries, readers, downloads, and help articles.</p></div><button className="btn btn-secondary" onClick={logout}>Sign out</button></div>
    <div className="admin-tabs" role="tablist">{tabs.map(({ id, label, icon: Icon }) => <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? "active" : ""} onClick={() => setTab(id)}><Icon size={16} />{label}</button>)}</div>
    {notice && <div className="notice notice-error admin-notice" role="status">{notice}</div>}
    {loading ? <p className="admin-loading">Loading…</p> : <>
      {tab === "overview" && stats && <div className="admin-stats">{[{ label: "Contact messages", value: stats.contacts, icon: Mail }, { label: "Subscribers", value: stats.subscribers, icon: Users }, { label: "Tracked downloads", value: stats.downloads, icon: Download }, { label: "Documentation articles", value: stats.articles, icon: BookOpen }].map(({ label, value, icon: Icon }) => <article className="card admin-stat" key={label}><span className="icon-tile"><Icon size={19} /></span><span>{label}</span><strong>{value}</strong></article>)}</div>}
      {tab === "contacts" && <div className="admin-list">{contacts.length ? contacts.map((item) => <article className="card admin-item" key={item._id}><div className="admin-item-head"><div><h2>{item.subject}</h2><p>{item.name} · <a href={`mailto:${item.email}`}>{item.email}</a></p></div><button className="icon-button danger" aria-label="Delete message" onClick={() => void deleteContact(item._id)}><Trash2 size={17} /></button></div><p className="admin-message">{item.message}</p><small>{new Date(item.createdAt).toLocaleString()}</small></article>) : <p className="admin-empty">No contact messages yet.</p>}</div>}
      {tab === "newsletter" && <div className="card admin-table-wrap"><table className="admin-table"><thead><tr><th>Email</th><th>Status</th><th>Subscribed</th></tr></thead><tbody>{subscribers.map((item) => <tr key={item._id}><td>{item.email}</td><td><span className="status-pill">{item.status}</span></td><td>{new Date(item.subscribedAt).toLocaleDateString()}</td></tr>)}</tbody></table>{!subscribers.length && <p className="admin-empty">No newsletter subscribers yet.</p>}</div>}
      {tab === "documentation" && <div className="admin-docs-layout">
        <form className="card admin-editor" onSubmit={(event) => void saveArticle(event)}><div className="admin-editor-head"><div><h2>{editingId ? "Edit article" : "New article"}</h2><p>Publish searchable help content.</p></div>{editingId && <button type="button" className="text-button" onClick={() => { setEditingId(""); setArticle(emptyArticle); }}>Cancel</button>}</div>
          <div className="form-field"><label htmlFor="doc-title">Title</label><input id="doc-title" required value={article.title} onChange={(event) => setArticle({ ...article, title: event.target.value })} /></div>
          <div className="form-field"><label htmlFor="doc-slug">URL slug</label><input id="doc-slug" required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" value={article.slug} onChange={(event) => setArticle({ ...article, slug: event.target.value })} /></div>
          <div className="form-field"><label htmlFor="doc-category">Category</label><input id="doc-category" required value={article.category} onChange={(event) => setArticle({ ...article, category: event.target.value })} /></div>
          <div className="form-field"><label htmlFor="doc-content">Content (plain text; use ## for headings and - for lists)</label><textarea id="doc-content" required minLength={10} value={article.content} onChange={(event) => setArticle({ ...article, content: event.target.value })} /></div>
          <label className="checkbox-line"><input type="checkbox" checked={article.published} onChange={(event) => setArticle({ ...article, published: event.target.checked })} /> Published</label>
          <button className="btn btn-primary"><Save size={16} /> Save article</button>
        </form>
        <div className="admin-list admin-article-list">{articles.map((item) => <article className="card admin-article" key={item._id}><div><span className="admin-category">{item.category} · {item.published ? "Published" : "Draft"}</span><h3>{item.title}</h3><code>/documentation/{item.slug}</code></div><div className="admin-article-actions"><button className="text-button" onClick={() => editArticle(item)}>Edit</button><button className="icon-button danger" aria-label={`Delete ${item.title}`} onClick={() => void deleteArticle(item._id)}><Trash2 size={16} /></button></div></article>)}{!articles.length && <p className="admin-empty">No documentation articles found.</p>}<p className="admin-seed-note"><Plus size={14} /> Default guides are created automatically when the documentation API is first used.</p></div>
      </div>}
    </>}
  </div></section>;
}
