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
  metricLabels: string[][];
  focus: { title: string; description: string };
};

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string;
  metrics: { value: string; unit: string }[];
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
      { value: "≈35", unit: "%" },
      { value: "900", unit: "+" },
    ],
    copy: {
      en: {
        sector: "Telecommunications / Operations",
        location: "Bogotá, Colombia",
        startLabel: "Jan 2026",
        endLabel: "Jul 2026",
        highlights: [
          "Automated an equipment inventory workflow, reducing inventory management time by approximately 35%.",
          "Built an application for management, monitoring and statistical analysis supporting network operations across more than 900 municipalities.",
          "Supported daily Network Operations Center (NOC) activities, including monitoring and management of telecommunications infrastructure.",
        ],
        metricLabels: [["reduction in inventory", "management time"], ["municipalities supported"]],
        focus: { title: "Operations Analytics", description: "Management, monitoring and statistical analysis" },
      },
      es: {
        sector: "Telecomunicaciones / Operaciones",
        location: "Bogotá, Colombia",
        startLabel: "Ene 2026",
        endLabel: "Jul 2026",
        highlights: [
          "Automaticé el flujo de inventario de equipos, reduciendo el tiempo de gestión del inventario aproximadamente en un 35%.",
          "Desarrollé un aplicativo de gestión, monitoreo y análisis estadístico que soporta operaciones de red en más de 900 municipios.",
          "Apoyé la operación diaria del Network Operations Center (NOC), incluyendo el monitoreo y la gestión de infraestructura de telecomunicaciones.",
        ],
        metricLabels: [["menos tiempo en la gestión", "del inventario"], ["municipios soportados"]],
        focus: { title: "Analítica de operaciones", description: "Gestión, monitoreo y análisis estadístico" },
      },
    },
  },
];

export function getExperience(locale: Locale) {
  return experience.map(({ copy, ...shared }) => ({ ...shared, ...copy[locale] }));
}
