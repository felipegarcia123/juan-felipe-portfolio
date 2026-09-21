import { existsSync } from "node:fs";
import path from "node:path";
import { profile } from "@/data/profile";
import type { Locale } from "@/lib/i18n/config";

// Server-only helper. Fails the build if a configured CV is missing, so the site never shows a dead CV link.
for (const href of Object.values(profile.cv)) {
  if (!existsSync(path.join(process.cwd(), "public", href))) {
    throw new Error(`CV file not found: public${href}`);
  }
}

export function getCvHref(locale: Locale) {
  return profile.cv[locale];
}
