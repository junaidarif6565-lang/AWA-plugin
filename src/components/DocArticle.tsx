import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export type DocArticleData = {
  title: string;
  slug: string;
  category: string;
  content: string;
  updatedAt?: string;
};

function renderContent(content: string) {
  const elements: React.ReactNode[] = [];
  let list: string[] = [];
  const flushList = () => {
    if (list.length) {
      elements.push(<ul key={`list-${elements.length}`}>{list.map((item, index) => <li key={index}>{item}</li>)}</ul>);
      list = [];
    }
  };
  content.split(/\r?\n/).forEach((line, index) => {
    const value = line.trim();
    if (!value) { flushList(); return; }
    if (value.startsWith("- ") || /^\d+\.\s/.test(value)) {
      list.push(value.replace(/^(- |\d+\.\s)/, ""));
      return;
    }
    flushList();
    if (value.startsWith("## ")) elements.push(<h2 key={index}>{value.slice(3)}</h2>);
    else if (value.startsWith("### ")) elements.push(<h3 key={index}>{value.slice(4)}</h3>);
    else elements.push(<p key={index}>{value.replaceAll("**", "").replaceAll("`", "")}</p>);
  });
  flushList();
  return elements;
}

export function DocArticle({ doc }: { doc: DocArticleData }) {
  return <article className="doc-article"><Link href="/documentation" className="doc-back"><ArrowLeft size={15} /> All documentation</Link><span className="eyebrow">{doc.category}</span><h1>{doc.title}</h1><div className="doc-body">{renderContent(doc.content)}</div></article>;
}
