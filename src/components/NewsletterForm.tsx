"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { newsletterSchema } from "@/lib/validation";

type Values = z.infer<typeof newsletterSchema>;

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [message, setMessage] = useState("");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Values>({
    resolver: zodResolver(newsletterSchema),
  });
  const submit = async (values: Values) => {
    setMessage("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Subscription could not be saved.");
      reset();
      setMessage(data.message);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    }
  };
  return (
    <form className={`newsletter-form ${compact ? "newsletter-compact" : ""}`} onSubmit={handleSubmit(submit)} noValidate>
      <div className="newsletter-row">
        <input aria-label="Email address" placeholder="you@example.com" type="email" {...register("email")} />
        <button className="btn btn-primary" disabled={isSubmitting} aria-label="Subscribe">
          {isSubmitting ? "..." : compact ? <ArrowRight size={17} /> : "Subscribe"}
        </button>
      </div>
      {errors.email && <span className="field-error">{errors.email.message}</span>}
      {message && <span className="newsletter-message">{message}</span>}
    </form>
  );
}
