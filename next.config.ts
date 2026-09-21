import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Styled 404 for URLs outside the /[lang] root layout (e.g. /foo).
    globalNotFound: true,
  },
  async redirects() {
    return [
      // English is the default locale. Temporary, so language detection can be added later.
      { source: "/", destination: "/en", permanent: false },
      // Case-study URLs from before localization.
      { source: "/projects/:slug", destination: "/en/projects/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
