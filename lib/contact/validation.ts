// Pure validation shared by the contact Server Action and the form UI (limits, labels).
export const contactReasons = [
  { value: "job", label: "Job opportunity" },
  { value: "freelance", label: "Freelance / project" },
  { value: "collaboration", label: "Collaboration" },
  { value: "networking", label: "Networking" },
  { value: "other", label: "Other" },
] as const;

export type ContactReason = (typeof contactReasons)[number]["value"];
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

export function reasonLabel(reason: ContactReason) {
  return contactReasons.find((option) => option.value === reason)?.label ?? "Other";
}

export function validateContact(values: ContactValues):
  | { ok: true; data: ContactInput }
  | { ok: false; errors: Partial<Record<ContactField, string>> } {
  const errors: Partial<Record<ContactField, string>> = {};
  const { name, email, reason, message } = values;

  if (name.length < contactLimits.name.min) errors.name = "Please enter your name.";
  else if (name.length > contactLimits.name.max) errors.name = `Name must be ${contactLimits.name.max} characters or fewer.`;
  else if (/[\r\n]/.test(name)) errors.name = "Name must be a single line.";

  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > contactLimits.email.max || !emailPattern.test(email) || /[\r\n]/.test(email)) errors.email = "Please enter a valid email address.";

  if (!contactReasons.some((option) => option.value === reason)) errors.reason = "Please choose a reason for contact.";

  if (message.length < contactLimits.message.min) errors.message = `Please write at least ${contactLimits.message.min} characters.`;
  else if (message.length > contactLimits.message.max) errors.message = `Message must be ${contactLimits.message.max} characters or fewer.`;

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, data: { name, email, reason: reason as ContactReason, message } };
}
