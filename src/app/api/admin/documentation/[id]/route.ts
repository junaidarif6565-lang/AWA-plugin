import { isValidObjectId } from "mongoose";
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-api";
import { connectToDatabase } from "@/lib/mongodb";
import { documentationSchema } from "@/lib/validation";
import { Documentation } from "@/models/Documentation";

export const runtime = "nodejs";

export async function PUT(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const { id } = await context.params;
  if (!isValidObjectId(id)) return NextResponse.json({ error: "Invalid article id." }, { status: 400 });
  try {
    const body: unknown = await request.json();
    const parsed = documentationSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Please check the article fields.", issues: parsed.error.flatten().fieldErrors }, { status: 400 });
    await connectToDatabase();
    const conflict = await Documentation.exists({ slug: parsed.data.slug, _id: { $ne: id } });
    if (conflict) return NextResponse.json({ error: "An article already uses that slug." }, { status: 409 });
    const doc = await Documentation.findByIdAndUpdate(id, parsed.data, { new: true, runValidators: true });
    if (!doc) return NextResponse.json({ error: "Article not found." }, { status: 404 });
    return NextResponse.json({ documentation: doc });
  } catch (error) {
    if (error instanceof SyntaxError) return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
    console.error("Documentation update failed:", error);
    return NextResponse.json({ error: "Article could not be saved." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const { id } = await context.params;
  if (!isValidObjectId(id)) return NextResponse.json({ error: "Invalid article id." }, { status: 400 });
  try {
    await connectToDatabase();
    const doc = await Documentation.findByIdAndDelete(id);
    if (!doc) return NextResponse.json({ error: "Article not found." }, { status: 404 });
    return NextResponse.json({ message: "Article deleted." });
  } catch (error) {
    console.error("Documentation deletion failed:", error);
    return NextResponse.json({ error: "Article could not be deleted." }, { status: 500 });
  }
}
