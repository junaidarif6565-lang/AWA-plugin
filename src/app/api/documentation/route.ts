import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { ensureDocumentationSeeded } from "@/lib/docs-seed";
import { Documentation } from "@/models/Documentation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    await connectToDatabase();
    await ensureDocumentationSeeded();
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q")?.trim();
    const category = searchParams.get("category")?.trim();
    const filter: Record<string, unknown> = { published: true };
    if (category) filter.category = category;
    if (query) {
      const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { title: { $regex: escaped, $options: "i" } },
        { category: { $regex: escaped, $options: "i" } },
        { content: { $regex: escaped, $options: "i" } },
      ];
    }
    const docs = await Documentation.find(filter).select("title slug category updatedAt").sort({ category: 1, title: 1 }).lean();
    return NextResponse.json({ documentation: docs });
  } catch (error) {
    console.error("Documentation lookup failed:", error);
    return NextResponse.json({ error: "Documentation is temporarily unavailable." }, { status: 500 });
  }
}
