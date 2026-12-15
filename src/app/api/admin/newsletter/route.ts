import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-api";
import { connectToDatabase } from "@/lib/mongodb";
import { Newsletter } from "@/models/Newsletter";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    await connectToDatabase();
    const subscribers = await Newsletter.find().sort({ subscribedAt: -1 }).limit(1000).lean();
    return NextResponse.json({ subscribers });
  } catch (error) {
    console.error("Newsletter management lookup failed:", error);
    return NextResponse.json({ error: "Newsletter subscribers are unavailable." }, { status: 500 });
  }
}
