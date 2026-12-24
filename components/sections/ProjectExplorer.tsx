"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { capabilities, otherProjects, type Capability, type ShowcaseProject } from "@/data/showcase";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";
import { Arrow } from "@/components/Arrow";
import { ProjectVisual } from "./ProjectVisual";
import { TechItem } from "@/components/TechIcon";

type ShowcaseCopy = Dictionary["showcase"];

export function ShowcaseCard({ project, locale, copyText, githubLabel, newTabLabel, idPrefix = "project-" }: { project: ShowcaseProject; locale: Locale; copyText: ShowcaseCopy; githubLabel: string; newTabLabel: string; idPrefix?: string }) {
  const copy = project.copy[locale];
  const href = project.href ? localePath(locale, project.href) : undefined;
  return <article id={`${idPrefix}${project.id}`} className={`showcase-card showcase-${project.level}`}>
    <ProjectVisual project={project} locale={locale} compact />
    <div className="showcase-copy">
      <div className="showcase-meta"><span>{copy.category}</span></div>
      <h3>{href ? <Link href={href}>{project.title}</Link> : project.title}</h3>
      <p className="showcase-summary">{copy.summary}</p>
      <p className="showcase-evidence">{copy.evidence}</p>
      {project.technologies.length > 0 && <ul className="showcase-tags" aria-label={copyText.technologies}>{project.technologies.slice(0, 5).map((technology) => <li key={technology}><TechItem name={technology} /></li>)}</ul>}
      <div className="showcase-actions">
        {href && <Link href={href}>{copyText.caseStudy} <Arrow /></Link>}
        {project.repositoryUrl && <a href={project.repositoryUrl} target="_blank" rel="noreferrer">{githubLabel} <Arrow diagonal /><span className="sr-only"> {newTabLabel}</span></a>}
      </div>
    </div>
  </article>;
}

export function ProjectExplorer({ locale, copyText, githubLabel, newTabLabel }: { locale: Locale; copyText: ShowcaseCopy; githubLabel: string; newTabLabel: string }) {
  const [active, setActive] = useState<Capability | "all">("all");
  const filtered = useMemo(() => active === "all" ? otherProjects : otherProjects.filter((project) => project.capabilities.includes(active)), [active]);
  useEffect(() => {
    function revealArchivedProject() {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id.startsWith("project-archive-")) return;
      setActive("all");
      requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "center" })));
    }
    window.addEventListener("hashchange", revealArchivedProject);
    return () => window.removeEventListener("hashchange", revealArchivedProject);
  }, []);
  return <section id="more-projects" className="section explorer" aria-labelledby="explorer-title">
    <div className="container">
      <div className="section-heading"><h2 id="explorer-title">{copyText.explorerTitle}</h2><p>{copyText.explorerIntro}</p></div>
      <div className="explorer-controls" role="group" aria-label={copyText.filterLabel}>
        <button type="button" aria-pressed={active === "all"} onClick={() => setActive("all")}>{copyText.allProjects}</button>
        {capabilities.filter((capability) => otherProjects.some((project) => project.capabilities.includes(capability.id))).map((capability) => <button type="button" key={capability.id} aria-pressed={active === capability.id} onClick={() => setActive(capability.id)}>{capability.short[locale]}</button>)}
      </div>
      <p className="explorer-count" aria-live="polite">{copyText.projectCount.replace("{count}", String(filtered.length))}</p>
      <div className="explorer-grid">{filtered.map((project) => <ShowcaseCard key={project.id} project={project} locale={locale} copyText={copyText} githubLabel={githubLabel} newTabLabel={newTabLabel} idPrefix="project-archive-" />)}</div>
    </div>
  </section>;
}
