import type { Locale } from "@/lib/i18n/config";

// Professional experience is kept separate from portfolio projects. Only verified outcomes;
// no proprietary code, data or internal architecture.
// `logo` stays undefined until an official asset is supplied with permission to use it.
// Place it in public/experience/ and set its real pixel dimensions. Never recreate a logo.
export type ExperienceLogo = {
  src: `/experience/${string}`;
  width: number;
  height: number;
};

type ExperienceCopy = {
  sector: string;
  location: string;
  startLabel: string;
  endLabel: string;
  highlights: string[];
  metricLabels: string[];
  focus: { title: string; description: string };
};

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string;
    metrics: { value: string; unit: string; icon: "time" | "place" }[];
  logo?: ExperienceLogo;
  copy: Record<Locale, ExperienceCopy>;
};

const experience: Experience[] = [
  {
    company: "Azteca Comunicaciones",
    role: "NOC Analyst Intern",
    start: "2026-01",
    end: "2026-07",
    metrics: [
      { value: "35", unit: "%", icon: "time" },
      { value: "900", unit: "+", icon: "place" },
    ],
    copy: {
      en: {
        sector: "Telecommunications / Operations",
        location: "Bogotá, Colombia",
        startLabel: "Jan 2026",
        endLabel: "Jul 2026",
        highlights: [
          "Automated network equipment inventory queries with Python and SSH, reducing inventory management time by approximately 35%.",
          "Deployed the tool on a company Linux server and connected it to a frontend and backend for employee use.",
          "Prepared Excel serial-number reports for selected equipment and supported NOC monitoring and reporting.",
        ],
        metricLabels: ["approximate reduction in inventory management time", "municipalities in the operations context"],
        focus: { title: "Operations Analytics", description: "Management, monitoring and statistical analysis" },
      },
      es: {
        sector: "Telecomunicaciones / Operaciones",
        location: "Bogotá, Colombia",
        startLabel: "Ene 2026",
        endLabel: "Jul 2026",
        highlights: [
          "Automaticé consultas del inventario de equipos de red con Python y SSH, reduciendo aproximadamente un 35% el tiempo de gestión del inventario.",
          "Desplegué la herramienta en un servidor Linux de la compañía y la conecté con un frontend y backend para uso de empleados.",
          "Preparé reportes Excel de seriales para equipos seleccionados y apoyé el monitoreo y los informes del NOC.",
        ],
        metricLabels: ["reducción aproximada del tiempo de gestión de inventario", "municipios en el ámbito de operaciones"],
        focus: { title: "Analítica de operaciones", description: "Gestión, monitoreo y análisis estadístico" },
      },
    },
  },
];

export function getExperience(locale: Locale) {
  return experience.map(({ copy, ...shared }) => ({ ...shared, ...copy[locale] }));
}
