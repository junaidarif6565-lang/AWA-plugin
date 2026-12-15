import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-api";
import { connectToDatabase } from "@/lib/mongodb";
import { Contact } from "@/models/Contact";
import { Documentation } from "@/models/Documentation";
import { Download } from "@/models/Download";
import { Newsletter } from "@/models/Newsletter";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    await connectToDatabase();
    const [contacts, subscribers, downloads, articles] = await Promise.all([
      Contact.countDocuments(), Newsletter.countDocuments({ status: "subscribed" }),
      Download.aggregate([{ $group: { _id: null, total: { $sum: "$downloadCount" } } }]),
      Documentation.countDocuments(),
    ]);
    return NextResponse.json({ contacts, subscribers, downloads: downloads[0]?.total ?? 0, articles });
  } catch (error) {
    console.error("Admin overview failed:", error);
    return NextResponse.json({ error: "Dashboard data is unavailable." }, { status: 500 });
  }
}
