import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import type { NextRequest } from "next/server";

export const SESSION_COOKIE = "cloneflow_admin";
const sessionDuration = 60 * 60 * 8;

export function shouldUseSecureCookie(request: Request) {
  const url = new URL(request.url);
  const forwardedProtocol = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    .trim()
    .toLowerCase();
  const hostname = url.hostname.replace(/^\[|\]$/g, "");
  const ipv4Parts = hostname.split(".");
  const isIpv4 = ipv4Parts.length === 4 && ipv4Parts.every(
    (part) => /^\d{1,3}$/.test(part) && Number(part) <= 255,
  );
  const octets = isIpv4 ? ipv4Parts.map(Number) : [];
  const privateIpv4 =
    isIpv4 &&
    (octets[0] === 10 ||
      octets[0] === 127 ||
      (octets[0] === 169 && octets[1] === 254) ||
      (octets[0] === 172 && octets[1] >= 16 && octets[1] <= 31) ||
      (octets[0] === 192 && octets[1] === 168));
  const localHost =
    ["localhost", "127.0.0.1", "::1"].includes(hostname) || privateIpv4;

  if (localHost) return url.protocol === "https:";
  return (
    url.protocol === "https:" ||
    forwardedProtocol === "https" ||
    process.env.NODE_ENV === "production"
  );
}

function sessionKey() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("ADMIN_SESSION_SECRET must contain at least 32 characters.");
  }
  return new TextEncoder().encode(secret);
}

export async function verifyAdminCredentials(email: string, password: string) {
  const adminEmail = process.env.ADMIN_EMAIL;
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;
  if (!adminEmail || !passwordHash) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD_HASH must be configured.");
  }
  return (
    email.toLowerCase() === adminEmail.toLowerCase() &&
    (await bcrypt.compare(password, passwordHash))
  );
}

export async function createAdminToken(email: string) {
  return new SignJWT({ role: "admin", email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${sessionDuration}s`)
    .sign(sessionKey());
}

export async function isAdminRequest(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return false;
  return isAdminToken(token);
}

export async function isAdminToken(token: string | undefined) {
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, sessionKey());
    return payload.role === "admin";
  } catch {
    return false;
  }
}
