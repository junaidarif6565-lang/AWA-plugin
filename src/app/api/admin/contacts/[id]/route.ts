import { isValidObjectId } from "mongoose";
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-api";
import { connectToDatabase } from "@/lib/mongodb";
import { Contact } from "@/models/Contact";

export const runtime = "nodejs";

export async function DELETE(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const { id } = await context.params;
  if (!isValidObjectId(id)) return NextResponse.json({ error: "Invalid message id." }, { status: 400 });
  try {
    await connectToDatabase();
    const deleted = await Contact.findByIdAndDelete(id);
    if (!deleted) return NextResponse.json({ error: "Message not found." }, { status: 404 });
    return NextResponse.json({ message: "Message deleted." });
  } catch (error) {
    console.error("Contact deletion failed:", error);
    return NextResponse.json({ error: "Message could not be deleted." }, { status: 500 });
  }
}
