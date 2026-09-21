// Pure validation shared by the contact Server Action and the form UI (limits, reason values).
// Validation returns error codes; the action maps them to locale-specific messages.
export const contactReasons = ["job", "freelance", "collaboration", "networking", "other"] as const;

export type ContactReason = (typeof contactReasons)[number];
export type ContactField = "name" | "email" | "reason" | "message";
export type ContactValues = Record<ContactField, string>;
export type ContactInput = { name: string; email: string; reason: ContactReason; message: string };

export const contactLimits = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  message: { min: 20, max: 5000 },
} as const;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export function readContactValues(formData: FormData): ContactValues {
  return { name: text(formData, "name"), email: text(formData, "email"), reason: text(formData, "reason"), message: text(formData, "message") };
}


export type ContactErrorCode =
  | "nameRequired" | "nameTooLong" | "nameSingleLine"
  | "emailRequired" | "emailInvalid"
  | "reasonRequired"
  | "messageTooShort" | "messageTooLong";

export function isContactReason(value: string): value is ContactReason {
  return (contactReasons as readonly string[]).includes(value);
}

export function validateContact(values: ContactValues):
  | { ok: true; data: ContactInput }
  | { ok: false; errors: Partial<Record<ContactField, ContactErrorCode>> } {
  const errors: Partial<Record<ContactField, ContactErrorCode>> = {};
  const { name, email, reason, message } = values;

  if (name.length < contactLimits.name.min) errors.name = "nameRequired";
  else if (name.length > contactLimits.name.max) errors.name = "nameTooLong";
  else if (/[\r\n]/.test(name)) errors.name = "nameSingleLine";

  if (!email) errors.email = "emailRequired";
  else if (email.length > contactLimits.email.max || !emailPattern.test(email) || /[\r\n]/.test(email)) errors.email = "emailInvalid";

  if (!isContactReason(reason)) errors.reason = "reasonRequired";

  if (message.length < contactLimits.message.min) errors.message = "messageTooShort";
  else if (message.length > contactLimits.message.max) errors.message = "messageTooLong";

  if (Object.keys(errors).length || !isContactReason(reason)) return { ok: false, errors };
  return { ok: true, data: { name, email, reason, message } };
}
