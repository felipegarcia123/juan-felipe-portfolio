import Image from "next/image";
import type { ShowcaseProject } from "@/data/showcase";
import type { Locale } from "@/lib/i18n/config";

export function ProjectVisual({ project, locale, compact = false }: { project: ShowcaseProject; locale: Locale; compact?: boolean }) {
  const screenshots: Partial<Record<ShowcaseProject["visual"], string>> = { fraud: "/projects/fraudstream/dashboard.png", merquia: "/projects/merquia/dashboard.png", retention: "/projects/retention-copilot/overview.png", stock: "/projects/stock-etl-pipeline/overview.png", loan: "/projects/bank-loan-analysis/report-overview.png", vendor: "/projects/vendor-performance-analysis/overview.png", medical: "/projects/medical-chatbot/overview.png" };
  const screenshot = screenshots[project.visual];
  if (screenshot) {
    return <div className={`visual-surface visual-real${compact ? " is-compact" : ""}`}>
      <Image src={screenshot} alt={locale === "es" ? `Captura real de la interfaz de ${project.title}` : `Authentic ${project.title} interface screenshot`} fill sizes="(max-width: 800px) 100vw, 45vw" />
      <span className="visual-caption">{project.title}</span>
    </div>;
  }

  const labels: Record<Locale, Record<string, [string, string]>> = {
    en: {
      stock: ["DATA ROUTE", "Ingest → BigQuery → API → dashboard"],
      loan: ["PORTFOLIO VIEW", "SQL → measures → Power BI"],
      vendor: ["SUPPLIER ANALYSIS", "Clean → compare → explain"],
      medical: ["DOCUMENT RAG", "Retrieve → cite context → answer"],
      "strava-app": ["STRAVA COACH APP", "Activities → analysis → report"],
    },
    es: {
      stock: ["RUTA DE DATOS", "Ingesta → BigQuery → API → dashboard"],
      loan: ["VISTA DE CARTERA", "SQL → medidas → Power BI"],
      vendor: ["ANÁLISIS DE PROVEEDORES", "Limpiar → comparar → explicar"],
      medical: ["RAG DOCUMENTAL", "Recuperar → dar contexto → responder"],
      "strava-app": ["STRAVA COACH APP", "Actividades → análisis → reporte"],
    },
  };
  const [label, note] = labels[locale][project.visual];
  return <div className={`visual-surface visual-placeholder visual-${project.visual}${compact ? " is-compact" : ""}`}>
    
    <div className="placeholder-mark" aria-hidden="true"><span /><span /><span /></div>
    <b>{label}</b><p>{note}</p>
    <span className="visual-caption">{locale === "es" ? "Diagrama basado en el proyecto" : "Project-based system view"}</span>
  </div>;
}
