import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isAdminToken, SESSION_COOKIE } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies();
  if (!(await isAdminToken(cookieStore.get(SESSION_COOKIE)?.value))) redirect("/admin/login");
  return children;
}
