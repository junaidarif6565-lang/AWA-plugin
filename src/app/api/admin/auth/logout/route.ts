import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, shouldUseSecureCookie } from "@/lib/admin-auth";

export async function POST(request: NextRequest) {
  const response = NextResponse.json({ message: "Signed out." });
  response.cookies.set(SESSION_COOKIE, "", { httpOnly: true, secure: shouldUseSecureCookie(request), sameSite: "strict", path: "/", maxAge: 0 });
  return response;
}
