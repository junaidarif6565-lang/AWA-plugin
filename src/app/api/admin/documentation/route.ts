import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-api";
import { connectToDatabase } from "@/lib/mongodb";
import { documentationSchema } from "@/lib/validation";
import { Documentation } from "@/models/Documentation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    await connectToDatabase();
    const docs = await Documentation.find().sort({ category: 1, title: 1 }).lean();
    return NextResponse.json({ documentation: docs });
  } catch (error) {
    console.error("Admin documentation lookup failed:", error);
    return NextResponse.json({ error: "Documentation management is unavailable." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    const body: unknown = await request.json();
    const parsed = documentationSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Please check the article fields.", issues: parsed.error.flatten().fieldErrors }, { status: 400 });
    await connectToDatabase();
    const exists = await Documentation.exists({ slug: parsed.data.slug });
    if (exists) return NextResponse.json({ error: "An article already uses that slug." }, { status: 409 });
    const doc = await Documentation.create(parsed.data);
    return NextResponse.json({ documentation: doc }, { status: 201 });
  } catch (error) {
    if (error instanceof SyntaxError) return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
    console.error("Documentation creation failed:", error);
    return NextResponse.json({ error: "Article could not be created." }, { status: 500 });
  }
}
