import type { Locale } from "@/lib/i18n/config";

// Single source of truth for public profile links. Add only confirmed public details.
// `email` is the public address; the contact form's private inbox is CONTACT_TO_EMAIL (server env).
// CV files live in public/cv/ and are checked at build time (see lib/cv.ts).
export const profile = {
  name: "Juan Felipe García García",
  links: {
    github: "https://github.com/felipegarcia123",
    linkedin: "https://www.linkedin.com/in/juan-felipe-garc%C3%ADa-garc%C3%ADa-9a167912a/",
    email: "garciajuanfelipe3@gmail.com",
  },
  cv: {
    en: "/cv/Juan_Felipe_Garcia_CV_EN.pdf",
    es: "/cv/Juan_Felipe_Garcia_CV_ES.pdf",
  } satisfies Record<Locale, `/cv/${string}.pdf`>,
};

// The four connected areas of the profile. Group titles come from the locale dictionary.
export const technologyGroups = [
  { key: "dataScience", items: ["Python", "pandas", "NumPy", "Scikit-learn", "XGBoost"] },
  { key: "analytics", items: ["SQL", "Power BI", "Excel"] },
  { key: "cloud", items: ["BigQuery", "Cloud Run", "FastAPI", "REST APIs", "Docker", "GitHub Actions", "AWS"] },
  { key: "ai", items: ["LLMs", "RAG", "LangChain", "Pinecone", "Prompt Engineering", "n8n"] },
] as const;
