import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { ensureDocumentationSeeded } from "@/lib/docs-seed";
import { Documentation } from "@/models/Documentation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await context.params;
    await connectToDatabase();
    await ensureDocumentationSeeded();
    const doc = await Documentation.findOne({ slug, published: true })
      .select("title slug category content updatedAt")
      .lean();
    if (!doc) return NextResponse.json({ error: "Documentation article not found." }, { status: 404 });
    return NextResponse.json({ documentation: doc });
  } catch (error) {
    console.error("Documentation article lookup failed:", error);
    return NextResponse.json({ error: "Documentation is temporarily unavailable." }, { status: 500 });
  }
}
