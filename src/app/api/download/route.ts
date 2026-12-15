import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Download } from "@/models/Download";

export const runtime = "nodejs";

export async function GET() {
  const downloadUrl = process.env.PLUGIN_DOWNLOAD_URL;
  if (!downloadUrl) {
    return NextResponse.json({ error: "The official plugin ZIP is not available yet. Please check back soon." }, { status: 503 });
  }
  let url: URL;
  try {
    url = new URL(downloadUrl);
  } catch {
    console.error("PLUGIN_DOWNLOAD_URL is not a valid URL.");
    return NextResponse.json({ error: "The plugin download is temporarily unavailable." }, { status: 503 });
  }
  if (url.protocol !== "https:") {
    console.error("PLUGIN_DOWNLOAD_URL must use HTTPS.");
    return NextResponse.json({ error: "The plugin download is temporarily unavailable." }, { status: 503 });
  }
  try {
    await connectToDatabase();
    const pluginVersion = process.env.PLUGIN_VERSION || "1.0.0";
    await Download.findOneAndUpdate(
      { pluginVersion },
      { $inc: { downloadCount: 1 }, $set: { downloadedAt: new Date() } },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true },
    );
    return NextResponse.redirect(url, { status: 302 });
  } catch (error) {
    console.error("Plugin download tracking failed:", error);
    return NextResponse.json({ error: "The download could not be started. Please try again later." }, { status: 500 });
  }
}
