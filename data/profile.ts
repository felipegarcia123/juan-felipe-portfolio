// Single source of truth for public profile links.
// Add only confirmed public details. A null value is omitted from the UI, never faked.
// `email` is the PUBLIC address; the contact form's private inbox is CONTACT_TO_EMAIL (server env).
// `cv` should point to a real file in public/, e.g. "/cv/juan-felipe-garcia-cv.pdf".
// Project demo URLs live on each project as `demoUrl` in data/projects.ts.
export const profile: {
  name: string;
  links: {
    github: string;
    linkedin: string | null;
    email: string | null;
    cv: string | null;
  };
} = {
  name: "Juan Felipe García",
  links: {
    github: "https://github.com/felipegarcia123",
    linkedin: null,
    email: null,
    cv: null,
  },
};

export const technologyGroups = [
  { title: "Data & Analytics", items: ["Python", "SQL", "Pandas", "Power BI"] },
  { title: "Machine Learning & AI", items: ["Scikit-learn", "XGBoost", "LLMs", "RAG"] },
  { title: "Cloud & Engineering", items: ["AWS", "GCP", "BigQuery", "FastAPI", "Docker", "GitHub Actions"] },
  { title: "Automation & Applications", items: ["Streamlit", "LangChain", "Pinecone", "n8n", "REST APIs"] },
];
