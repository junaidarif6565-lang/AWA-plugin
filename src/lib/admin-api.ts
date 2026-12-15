import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";

export async function requireAdmin(request: NextRequest) {
  if (await isAdminRequest(request)) return null;
  return NextResponse.json({ error: "Authentication required." }, { status: 401 });
}
