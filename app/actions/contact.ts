"use server";

import { headers } from "next/headers";
import { readContactValues, validateContact, type ContactField, type ContactValues } from "@/lib/contact/validation";
import { contactRateLimiter } from "@/lib/contact/rate-limit";
import { getEmailConfig, sendContactEmail } from "@/lib/contact/send-email";

// `attempt` increments on every response so the form can remount with the returned values.
export type ContactState = { attempt: number } & (
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors?: Partial<Record<ContactField, string>>; values: ContactValues }
  | { status: "unavailable"; message: string; values: ContactValues }
  | { status: "rate_limited"; message: string; values: ContactValues }
  | { status: "success"; email: string }
);

async function clientKey() {
  const list = await headers();
  return list.get("x-forwarded-for")?.split(",")[0]?.trim() || list.get("x-real-ip") || "unknown";
}

export async function submitContact(previous: ContactState, formData: FormData): Promise<ContactState> {
  const attempt = previous.attempt + 1;
  // Honeypot: humans never see or fill this field. Bots are dropped silently and nothing is sent.
  const trap = formData.get("website");
  if (typeof trap === "string" && trap.trim()) return { attempt, status: "success", email: "" };

  const values = readContactValues(formData);
  const result = validateContact(values);
  if (!result.ok) return { attempt, status: "error", message: "Please review the highlighted fields.", fieldErrors: result.errors, values };

  if (!(await contactRateLimiter.limit(await clientKey())).ok) {
    return { attempt, status: "rate_limited", message: "Too many messages in a short time. Please try again in a few minutes.", values };
  }

  const config = getEmailConfig();
  if (!config) {
    return { attempt, status: "unavailable", message: "The contact form isn’t connected to email delivery yet, so your message was not sent. Please use the profile links on this page in the meantime.", values };
  }

  try {
    const sent = await sendContactEmail(config, result.data);
    if (sent.ok) return { attempt, status: "success", email: result.data.email };
  } catch {
    console.error("Contact email failed: request error");
  }
  return { attempt, status: "error", message: "Your message could not be sent. Please try again later.", values };
}
