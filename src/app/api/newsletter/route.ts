import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { clientAddress, rateLimit } from "@/lib/rate-limit";
import { newsletterSchema } from "@/lib/validation";
import { Newsletter } from "@/models/Newsletter";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const rate = rateLimit(`newsletter:${clientAddress(request)}`, 5);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, {
      status: 429, headers: { "Retry-After": String(rate.retryAfter) },
    });
  }
  try {
    const body: unknown = await request.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    await connectToDatabase();
    await Newsletter.findOneAndUpdate(
      { email: parsed.data.email.toLowerCase() },
      { $set: { status: "subscribed", subscribedAt: new Date() } },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true },
    );
    return NextResponse.json({ message: "You're on the list. Thanks for subscribing." }, { status: 201 });
  } catch (error) {
    if (error instanceof SyntaxError) return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
    console.error("Newsletter subscription failed:", error);
    return NextResponse.json({ error: "We couldn't save your subscription. Please try again later." }, { status: 500 });
  }
}
