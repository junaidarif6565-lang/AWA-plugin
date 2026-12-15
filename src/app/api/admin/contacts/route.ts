import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-api";
import { connectToDatabase } from "@/lib/mongodb";
import { Contact } from "@/models/Contact";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    await connectToDatabase();
    const contacts = await Contact.find().sort({ createdAt: -1 }).limit(200).lean();
    return NextResponse.json({ contacts });
  } catch (error) {
    console.error("Contact management lookup failed:", error);
    return NextResponse.json({ error: "Contact messages are unavailable." }, { status: 500 });
  }
}
