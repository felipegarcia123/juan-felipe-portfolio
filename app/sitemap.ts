import type { MetadataRoute } from "next";
import { projectSlugs } from "@/data/projects";
import { localePath, locales } from "@/lib/i18n/config";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  const paths = [
    ...locales.map((locale) => localePath(locale)),
    ...locales.flatMap((locale) => projectSlugs.map((slug) => localePath(locale, `/projects/${slug}`))),
  ];

  return paths.map((path) => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency: "monthly",
    priority: path.split("/").filter(Boolean).length === 1 ? 1 : 0.8,
  }));
}
