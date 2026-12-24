// Production origin used for canonical URLs, language alternates, sitemaps and Open Graph.
// Keep the professional domain as the fallback; SITE_URL can still override it per environment.
function resolveSiteUrl(): URL | undefined {
  const raw = process.env.SITE_URL || "https://felipegarcia.tech";
  if (!raw) return undefined;
  try {
    return new URL(raw);
  } catch {
    return undefined;
  }
}

export const siteUrl = resolveSiteUrl();
