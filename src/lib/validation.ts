import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  subject: z.string().trim().min(3, "Add a subject.").max(160),
  message: z.string().trim().min(10, "Please include a little more detail.").max(5000),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(254),
});

export const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(200),
});

export const documentationSchema = z.object({
  title: z.string().trim().min(3).max(160),
  slug: z.string().trim().min(2).max(180).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  category: z.string().trim().min(2).max(80),
  content: z.string().trim().min(10).max(30000),
  published: z.boolean().default(true),
});
