export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Internal href for a locale. `path` starts with "/" and may include a hash, e.g. "/#projects". */
export function localePath(locale: Locale, path = "/") {
  if (path === "/") return `/${locale}`;
  if (path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

export const openGraphLocale: Record<Locale, string> = { en: "en_US", es: "es_CO" };

/** Name of each locale written in that language, for the language switcher. */
export const localeNames: Record<Locale, string> = { en: "English", es: "Español" };
