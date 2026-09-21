// Production origin used for canonical URLs, language alternates and Open Graph images.
// Set SITE_URL (e.g. https://example.com) at build time. On Vercel, the project's production
// domain is used when SITE_URL is absent. Without either, absolute URLs are omitted rather
// than pointing at localhost or an invented domain.
function resolveSiteUrl(): URL | undefined {
  const raw = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  if (!raw) return undefined;
  try {
    return new URL(raw);
  } catch {
    return undefined;
  }
}

export const siteUrl = resolveSiteUrl();
