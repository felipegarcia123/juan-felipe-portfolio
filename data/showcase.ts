import type { Locale } from "@/lib/i18n/config";
import { profile } from "./profile";

export type Capability = "ml" | "analytics" | "data" | "agents" | "software";
export type ProjectLevel = "flagship" | "selected" | "additional";
export type VisualKind = "fraud" | "merquia" | "retention" | "stock" | "loan" | "vendor" | "medical" | "strava-app";

export type ShowcaseProject = {
  id: string;
  title: string;
  level: ProjectLevel;
  capabilities: Capability[];
  technologies: string[];
  visual: VisualKind;
  href?: string;
  repositoryUrl?: string;
  copy: Record<Locale, { category: string; summary: string; evidence: string }>;
};

const gh = profile.links.github;

export const capabilities: { id: Capability; title: Record<Locale, string>; short: Record<Locale, string> }[] = [
  { id: "ml", title: { en: "Data Science & Machine Learning", es: "Ciencia de datos y Machine Learning" }, short: { en: "Models", es: "Modelos" } },
  { id: "analytics", title: { en: "Analytics & Business Intelligence", es: "Analítica e inteligencia de negocios" }, short: { en: "Analytics", es: "Analítica" } },
  { id: "data", title: { en: "Data Engineering, Cloud & MLOps", es: "Ingeniería de datos, cloud y MLOps" }, short: { en: "Pipelines", es: "Pipelines" } },
  { id: "agents", title: { en: "Applied AI & Agentic Systems", es: "IA aplicada y sistemas agénticos" }, short: { en: "AI systems", es: "Sistemas de IA" } },
  { id: "software", title: { en: "Software Engineering & Automation", es: "Ingeniería de software y automatización" }, short: { en: "Products", es: "Productos" } },
];

const allShowcaseProjects: ShowcaseProject[] = [
  {
    id: "fraudstream", title: "FraudStream ML", level: "flagship" , capabilities: ["ml", "data", "software"],
    technologies: ["Python", "pandas", "scikit-learn", "Pandera", "FastAPI", "PostgreSQL", "Docker", "GitHub Actions"], visual: "fraud", href: "/projects/fraudstream", repositoryUrl: `${gh}/FraudStreamML`,
    copy: {
      en: { category: "Fraud detection · MLOps", summary: "A reproducible fraud scoring system spanning PaySim data validation, temporal evaluation, online and batch inference, persistence and drift checks.", evidence: "Frozen PaySim test metrics: 0.3560 AP, 74.07% precision and 23.96% recall; synthetic benchmark, not live financial results." },
      es: { category: "Detección de fraude · MLOps", summary: "Sistema reproducible de scoring de fraude: validación PaySim, evaluación temporal, inferencia online y batch, persistencia y monitoreo de drift.", evidence: "Prueba PaySim congelada: AP 0,3560, precisión 74,07% y recall 23,96%; benchmark sintético, no resultados financieros reales." },
    },
  },
  {
    id: "merquia", title: "Merquia", level: "flagship" , capabilities: ["analytics", "software", "agents"],
    technologies: ["Next.js", "TypeScript", "FastAPI", "Python", "PostgreSQL", "Neon", "Vercel"], visual: "merquia", href: "/projects/merquia", repositoryUrl: `${gh}/Merqia`,
    copy: {
      en: { category: "Retail operations · product engineering", summary: "A modular point-of-sale and business analytics MVP for sales, inventory, purchasing, suppliers, cash and reporting.", evidence: "The repository documents one supermarket demo scenario with synthetic data; it does not establish results at a real business." },
      es: { category: "Operación comercial · ingeniería de producto", summary: "MVP modular de punto de venta y analítica comercial para ventas, inventario, compras, proveedores, caja e informes.", evidence: "El repositorio documenta un escenario de demostración de supermercado con datos sintéticos; no acredita resultados en un comercio real." },
    },
  },
  {
    id: "retention-copilot", title: "Retention Copilot", level: "selected" , capabilities: ["ml", "analytics", "software"],
    technologies: ["Python", "scikit-learn", "XGBoost", "Streamlit"], visual: "retention", href: "/projects/retention-copilot", repositoryUrl: `${gh}/bank-churn-profit-optimization`,
    copy: {
      en: { category: "Churn prediction · decision support", summary: "Ranks a retention contact list by expected benefit instead of churn score alone.", evidence: "0.855 ROC-AUC · 31.5% fewer contacts and US$6,405 more simulated benefit versus contacting everyone. Not observed revenue." },
      es: { category: "Predicción de churn · apoyo a decisiones", summary: "Prioriza los contactos de retención por beneficio esperado, no solo por score de abandono.", evidence: "ROC-AUC 0,855 · 31,5% menos contactos y US$6.405 más de beneficio simulado frente a contactar a todos. No son ingresos observados." },
    },
  },
  {
    id: "stock-etl", title: "Stock ETL Pipeline", level: "selected" , capabilities: ["analytics", "data", "agents", "software"],
    technologies: ["Python", "BigQuery", "FastAPI", "Streamlit", "Claude"], visual: "stock", href: "/projects/stock-etl-pipeline", repositoryUrl: `${gh}/stock-etl-pipeline`,
    copy: {
      en: { category: "Cloud data engineering", summary: "Scheduled market-data ingestion into BigQuery, exposed through an API, dashboard and language-model chat interface.", evidence: "The project connects ingestion, storage, API delivery and analysis in one workflow." },
      es: { category: "Ingeniería de datos cloud", summary: "Ingesta programada de datos de mercado en BigQuery, expuesta mediante API, dashboard e interfaz conversacional con un modelo de lenguaje.", evidence: "El proyecto conecta ingesta, almacenamiento, API y análisis en un mismo flujo." },
    },
  },
  {
    id: "bank-loan", title: "Bank Loan Analysis", level: "selected" , capabilities: ["analytics"], technologies: ["SQL", "Power BI"], visual: "loan", href: "/projects/bank-loan-analysis", repositoryUrl: `${gh}/Bank-Loan-Analysis-using-PowerBI.`,
    copy: {
      en: { category: "Portfolio analytics · BI", summary: "Loan-book reporting with SQL-backed indicators, DAX measures and portfolio breakdowns.", evidence: "38,576 loan records analyzed with SQL-validated portfolio KPIs." },
      es: { category: "Analítica de cartera · BI", summary: "Dashboard de cartera con indicadores respaldados por SQL, medidas DAX y desgloses de préstamos.", evidence: "38.576 préstamos analizados con indicadores de cartera validados mediante SQL." },
    },
  },
  {
    id: "strava-coach-app", title: "Strava Coach App", level: "additional" , capabilities: ["analytics", "agents", "software"],
    technologies: ["FastAPI", "PostgreSQL", "Celery", "Redis", "Anthropic"], visual: "strava-app",
    copy: {
      en: { category: "Training analytics · product engineering", summary: "A training dashboard and coaching app with a FastAPI backend, persisted activity data and asynchronous processing.", evidence: "The project combines activity analysis, background work and an AI coaching interface." },
      es: { category: "Analítica de entrenamiento · ingeniería de producto", summary: "Dashboard y aplicación de coaching con backend FastAPI, actividades persistidas y procesamiento asíncrono.", evidence: "El proyecto integra análisis de actividad, tareas en segundo plano e interfaz de coaching con IA." },
    },
  },
  {
    id: "vendor-performance", title: "Vendor Performance Analysis", level: "additional" , capabilities: ["ml", "analytics"], technologies: ["Python", "SQL", "Power BI"], visual: "vendor", href: "/projects/vendor-performance-analysis", repositoryUrl: `${gh}/Vendor_Performance_Analysis-sql-python-powerbi`,
    copy: {
      en: { category: "Business analytics", summary: "An analysis of supplier performance and purchasing data, connecting SQL exploration with a Power BI report.", evidence: "The case study documents data preparation, analysis and dashboard findings." },
      es: { category: "Analítica empresarial", summary: "Análisis de desempeño de proveedores y datos de compras que conecta exploración en SQL con un informe en Power BI.", evidence: "El caso documenta la preparación, el análisis y los hallazgos del dashboard." },
    },
  },
  {
    id: "medical-chatbot", title: "Medical Chatbot", level: "additional" , capabilities: ["agents", "software"], technologies: ["RAG", "LangChain", "Pinecone", "Flask"], visual: "medical", href: "/projects/medical-chatbot", repositoryUrl: `${gh}/Medical-Chatbot-with-LLMs`,
    copy: {
      en: { category: "RAG · prototype", summary: "A retrieval-augmented question-answering prototype over supplied medical documents.", evidence: "A prototype, not a clinically validated or medically approved tool." },
      es: { category: "RAG · prototipo", summary: "Prototipo de preguntas y respuestas con recuperación sobre documentos médicos suministrados.", evidence: "Es un prototipo; no es una herramienta validada clínicamente ni aprobada para uso médico." },
    },
  },
];

const featuredIds = new Set(["fraudstream", "merquia", "retention-copilot"]);
export const showcaseProjects = allShowcaseProjects.filter((project) => Boolean(project.href || project.repositoryUrl));
export const flagshipProjects = ["retention-copilot", "fraudstream", "merquia"].map((id) => showcaseProjects.find((project) => project.id === id)!);
export const otherProjects = showcaseProjects.filter((project) => !featuredIds.has(project.id));
export const projectsForCapability = (capability: Capability) => showcaseProjects.filter((project) => project.capabilities.includes(capability));
