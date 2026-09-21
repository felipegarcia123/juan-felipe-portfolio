import type { Metadata } from "next";
import { defaultLocale, locales, localePath, openGraphLocale, type Locale } from "@/lib/i18n/config";
import { siteUrl } from "@/lib/site";

/**
 * Canonical URL, hreflang alternates (with x-default → English) and Open Graph locales for a page.
 * Absolute URLs need a production origin, so canonical and alternates are only emitted when
 * SITE_URL (or the Vercel production domain) is configured.
 */
export function localizedPageMetadata(locale: Locale, path = "/"): Pick<Metadata, "metadataBase" | "alternates"> & {
  openGraph: { locale: string; alternateLocale: string[]; url?: string };
} {
  const openGraph = {
    locale: openGraphLocale[locale],
    alternateLocale: locales.filter((other) => other !== locale).map((other) => openGraphLocale[other]),
    ...(siteUrl ? { url: localePath(locale, path) } : {}),
  };
  if (!siteUrl) return { openGraph };
  return {
    metadataBase: siteUrl,
    alternates: {
      canonical: localePath(locale, path),
      languages: {
        ...Object.fromEntries(locales.map((other) => [other, localePath(other, path)])),
        "x-default": localePath(defaultLocale, path),
      },
    },
    openGraph,
  };
}
