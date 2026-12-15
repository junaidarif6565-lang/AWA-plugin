import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { clientAddress, rateLimit } from "@/lib/rate-limit";
import { contactSchema } from "@/lib/validation";
import { Contact } from "@/models/Contact";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const rate = rateLimit(`contact:${clientAddress(request)}`, 5);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Too many messages. Please try again shortly." }, {
      status: 429, headers: { "Retry-After": String(rate.retryAfter) },
    });
  }
  try {
    const body: unknown = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Please check the form fields.", issues: parsed.error.flatten().fieldErrors }, { status: 400 });
    }
    await connectToDatabase();
    await Contact.create(parsed.data);
    return NextResponse.json({ message: "Thanks for reaching out. Your message has been received." }, { status: 201 });
  } catch (error) {
    if (error instanceof SyntaxError) return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
    console.error("Contact submission failed:", error);
    return NextResponse.json({ error: "We couldn't save your message. Please try again later." }, { status: 500 });
  }
}
