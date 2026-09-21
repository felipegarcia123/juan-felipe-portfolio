// Server-side email delivery through the Resend REST API (no SDK).
// Import only from Server Actions / server code: it reads secret environment variables.
import type { ContactInput } from "./validation";

type EmailConfig = { apiKey: string; to: string; from: string };

export function getEmailConfig(): EmailConfig | null {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  return apiKey && to && from ? { apiKey, to, from } : null;
}

const singleLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

export async function sendContactEmail(
  config: EmailConfig,
  input: ContactInput,
  context: { reason: string; locale: string },
): Promise<{ ok: boolean }> {
  const { reason, locale } = context;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: config.from,
      to: [config.to],
      reply_to: input.email,
      subject: singleLine(`[Portfolio · ${locale.toUpperCase()}] ${reason} — ${input.name}`),
      // Plain text only: visitor input is never interpreted as HTML.
      text: `Name: ${input.name}\nEmail: ${input.email}\nReason: ${reason}\nPortfolio language: ${locale}\n\n${input.message}\n`,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    console.error(`Contact email failed: Resend responded with ${response.status}`);
    return { ok: false };
  }
  return { ok: true };
}
