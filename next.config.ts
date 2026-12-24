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
      { source: "/projects/comprefacil", destination: "/en/projects/merquia", permanent: true },
      { source: "/projects/:slug", destination: "/en/projects/:slug", permanent: true },
      // Keep legacy Comprefácil case-study URLs pointing to the renamed project.
      { source: "/en/projects/comprefacil", destination: "/en/projects/merquia", permanent: true },
      { source: "/es/projects/comprefacil", destination: "/es/projects/merquia", permanent: true },
    ];
  },
};

export default nextConfig;
