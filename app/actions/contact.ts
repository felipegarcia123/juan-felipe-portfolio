"use server";

import { headers } from "next/headers";
import { profile } from "@/data/profile";
import { defaultLocale, getDictionary, isLocale, type Dictionary } from "@/lib/i18n";
import { contactLimits, readContactValues, validateContact, type ContactErrorCode, type ContactField, type ContactValues } from "@/lib/contact/validation";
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

function errorMessage(code: ContactErrorCode, errors: Dictionary["contact"]["errors"]) {
  switch (code) {
    case "nameTooLong": return errors.nameTooLong(contactLimits.name.max);
    case "messageTooShort": return errors.messageTooShort(contactLimits.message.min);
    case "messageTooLong": return errors.messageTooLong(contactLimits.message.max);
    default: return errors[code];
  }
}

async function clientKey() {
  const list = await headers();
  return list.get("x-forwarded-for")?.split(",")[0]?.trim() || list.get("x-real-ip") || "unknown";
}

export async function submitContact(previous: ContactState, formData: FormData): Promise<ContactState> {
  const attempt = previous.attempt + 1;
  // The locale comes from a hidden field; only known locales are accepted.
  const rawLocale = formData.get("locale");
  const locale = typeof rawLocale === "string" && isLocale(rawLocale) ? rawLocale : defaultLocale;
  const dict = getDictionary(locale).contact;

  // Honeypot: humans never see or fill this field. Bots are dropped silently and nothing is sent.
  const trap = formData.get("website");
  if (typeof trap === "string" && trap.trim()) return { attempt, status: "success", email: "" };

  const values = readContactValues(formData);
  const result = validateContact(values);
  if (!result.ok) {
    const fieldErrors = Object.fromEntries(
      Object.entries(result.errors).map(([field, code]) => [field, errorMessage(code, dict.errors)]),
    ) as Partial<Record<ContactField, string>>;
    return { attempt, status: "error", message: dict.status.invalid, fieldErrors, values };
  }

  if (!(await contactRateLimiter.limit(await clientKey())).ok) {
    return { attempt, status: "rate_limited", message: dict.status.rateLimited, values };
  }

  const config = getEmailConfig();
  if (!config) {
    return { attempt, status: "unavailable", message: dict.status.unavailable(profile.links.email), values };
  }

  try {
    const reason = getDictionary("en").contact.form.reasons[result.data.reason];
    const sent = await sendContactEmail(config, result.data, { reason, locale });
    if (sent.ok) return { attempt, status: "success", email: result.data.email };
  } catch {
    console.error("Contact email failed: request error");
  }
  return { attempt, status: "error", message: dict.status.failed, values };
}
