import type { Metadata } from "next";
import { DocumentationArticle } from "@/components/DocumentationArticle";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: slug.replaceAll("-", " "), description: `AWA Migration Plugin guide: ${slug.replaceAll("-", " ")}.` };
}

export default async function DocumentationArticlePage({ params }: Props) {
  const { slug } = await params;
  return <DocumentationArticle slug={slug} />;
}
