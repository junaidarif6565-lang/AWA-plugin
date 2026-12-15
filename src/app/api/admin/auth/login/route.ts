import { NextRequest, NextResponse } from "next/server";
import { createAdminToken, SESSION_COOKIE, shouldUseSecureCookie, verifyAdminCredentials } from "@/lib/admin-auth";
import { connectToDatabase } from "@/lib/mongodb";
import { rateLimit } from "@/lib/rate-limit";
import { loginSchema } from "@/lib/validation";
import { Admin } from "@/models/Admin";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const address = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rate = rateLimit(`admin-login:${address}`, 5, 5 * 60_000);
  if (!rate.allowed) return NextResponse.json({ error: "Too many login attempts. Try again later." }, { status: 429 });
  try {
    const body: unknown = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Enter a valid email and password." }, { status: 400 });
    if (!(await verifyAdminCredentials(parsed.data.email, parsed.data.password))) {
      return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
    }
    await connectToDatabase();
    await Admin.updateOne(
      { email: parsed.data.email.toLowerCase() },
      { $setOnInsert: { email: parsed.data.email.toLowerCase(), passwordHash: process.env.ADMIN_PASSWORD_HASH, role: "admin" } },
      { upsert: true },
    );
    const token = await createAdminToken(parsed.data.email.toLowerCase());
    const response = NextResponse.json({ message: "Signed in." });
    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true, secure: shouldUseSecureCookie(request), sameSite: "strict",
      path: "/", maxAge: 60 * 60 * 8,
    });
    return response;
  } catch (error) {
    console.error("Admin login failed:", error);
    return NextResponse.json({ error: "Admin sign-in is unavailable. Check server configuration." }, { status: 500 });
  }
}
