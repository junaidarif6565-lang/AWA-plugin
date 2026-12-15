"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { contactSchema } from "@/lib/validation";

type Values = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Values>({
    resolver: zodResolver(contactSchema),
  });
  const submit = async (values: Values) => {
    setNotice(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Your message could not be sent.");
      reset();
      setNotice({ ok: true, text: data.message });
    } catch (error) {
      setNotice({ ok: false, text: error instanceof Error ? error.message : "Something went wrong." });
    }
  };
  return (
    <form onSubmit={handleSubmit(submit)} noValidate>
      {notice && <div role="status" className={`notice ${notice.ok ? "notice-success" : "notice-error"}`}>{notice.text}</div>}
      <div className="form-field"><label htmlFor="name">Name</label><input id="name" autoComplete="name" {...register("name")} />{errors.name && <span className="field-error">{errors.name.message}</span>}</div>
      <div className="form-field"><label htmlFor="email">Email</label><input id="email" type="email" autoComplete="email" {...register("email")} />{errors.email && <span className="field-error">{errors.email.message}</span>}</div>
      <div className="form-field"><label htmlFor="subject">Subject</label><input id="subject" {...register("subject")} />{errors.subject && <span className="field-error">{errors.subject.message}</span>}</div>
      <div className="form-field"><label htmlFor="message">Message</label><textarea id="message" rows={6} {...register("message")} />{errors.message && <span className="field-error">{errors.message.message}</span>}</div>
      <button className="btn btn-primary" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send message"}</button>
    </form>
  );
}
