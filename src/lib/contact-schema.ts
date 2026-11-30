import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email is too long."),
  topic: z
    .string()
    .trim()
    .max(80)
    .optional()
    .default("Portfolio Inquiry"),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about your inquiry.")
    .max(2000, "Message must be 2000 characters or fewer."),
  company: z.string().max(120).optional().default(""),
});

export type ContactPayload = z.infer<typeof contactSchema>;

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}
