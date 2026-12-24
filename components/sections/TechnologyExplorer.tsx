"use client";

import { useState } from "react";
import { capabilities, otherProjects, showcaseProjects, type Capability } from "@/data/showcase";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";
import { localePath } from "@/lib/i18n/config";
import Link from "next/link";
import { TechItem } from "@/components/TechIcon";

const capabilityCopy: Record<Locale, Record<Capability, string>> = {
  en: { ml: "Predictive models and evaluation", analytics: "Business reporting and decision support", data: "Ingestion, APIs, storage and operations", agents: "Retrieval, language models and workflow automation", software: "Interfaces, services and end-to-end delivery" },
  es: { ml: "Modelos predictivos y evaluación", analytics: "Reportes y apoyo a decisiones", data: "Ingesta, APIs, almacenamiento y operación", agents: "Recuperación, modelos de lenguaje y automatización", software: "Interfaces, servicios y desarrollo end-to-end" },
};

export function TechnologyExplorer({ locale, copyText }: { locale: Locale; copyText: Dictionary["showcase"] }) {
  const [active, setActive] = useState<Capability>("data");
  const group = capabilities.find((item) => item.id === active)!;
  const related = showcaseProjects.filter((project) => project.capabilities.includes(active));
  const technologies = [...new Set(related.flatMap((project) => project.technologies))].slice(0, 10);
  return <section id="capabilities" className="section capabilities" aria-labelledby="capabilities-title">
    <div className="container capability-layout">
      <div><h2 id="capabilities-title">{copyText.capabilityTitle}</h2><p className="capability-intro">{copyText.capabilityIntro}</p>
        <div className="capability-list" role="group" aria-label={copyText.capabilityLabel}>{capabilities.map((item) => <button key={item.id} type="button" className={active === item.id ? "is-active" : ""} aria-pressed={active === item.id} onClick={() => setActive(item.id)}>{item.title[locale]}<b aria-hidden="true">↗</b></button>)}</div>
      </div>
      <div className="capability-detail" aria-live="polite">
        <div className="capability-detail-head"><h3>{group.title[locale]}</h3><p>{capabilityCopy[locale][active]}</p></div>
        <ul className="technology-cloud">{technologies.map((technology) => <li key={technology}><TechItem name={technology} /></li>)}</ul>
        <div className="capability-projects"><span>{copyText.relatedProjects}</span>{related.map((project) => {
          const anchor = otherProjects.some((item) => item.id === project.id) ? `/#project-archive-${project.id}` : `/#project-${project.id}`;
          return <Link key={project.id} href={localePath(locale, anchor)}>{project.title}<b aria-hidden="true">↗</b></Link>;
        })}</div>
      </div>
    </div>
  </section>;
}
