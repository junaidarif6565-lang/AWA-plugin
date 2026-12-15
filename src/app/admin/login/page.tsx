"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { LockKeyhole } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { loginSchema } from "@/lib/validation";

type Values = z.infer<typeof loginSchema>;

export default function AdminLoginPage() {
  const [error, setError] = useState("");
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<Values>({ resolver: zodResolver(loginSchema) });
  const submit = async (values: Values) => {
    setError("");
    try {
      const response = await fetch("/api/admin/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to sign in.");
      window.location.replace("/admin");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to sign in.");
    }
  };
  return <section className="admin-login-wrap"><div className="card admin-login-card"><span className="icon-tile"><LockKeyhole size={21} /></span><span className="eyebrow">AWA Migration Plugin</span><h1>Admin sign in</h1><p>Use the server-configured admin account to continue.</p>{error && <div role="alert" className="notice notice-error">{error}</div>}<form onSubmit={handleSubmit(submit)} noValidate><div className="form-field"><label htmlFor="admin-email">Email</label><input id="admin-email" type="email" autoComplete="username" {...register("email")} /></div><div className="form-field"><label htmlFor="admin-password">Password</label><input id="admin-password" type="password" autoComplete="current-password" {...register("password")} /></div><button className="btn btn-primary" disabled={isSubmitting}>{isSubmitting ? "Signing in…" : "Sign in"}</button></form><Link className="admin-back-link" href="/">← Back to website</Link></div></section>;
}
