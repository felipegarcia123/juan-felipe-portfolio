import Link from "next/link";
import type { Project } from "@/types/project";
import { Arrow } from "@/components/Arrow";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { ProjectMedia } from "./ProjectMedia";
import { ProjectMetrics } from "./ProjectMetrics";
import { ProjectTechnologies } from "./ProjectTechnologies";

export function FeaturedProject({ project, locale, dict }: { project: Project; locale: Locale; dict: Dictionary }) {
  const href = localePath(locale, `/projects/${project.slug}`);
  return (
    <article className="featured-case">
      <div className="featured-case-intro">
        <div className="featured-case-summary">
          <p className="eyebrow">{project.category}</p>
          <h3><Link href={href}>{project.title}</Link></h3>
          <p className="featured-problem">{project.problem?.[0] ?? project.description}</p>
        </div>
        <div className="featured-case-actions">
          <ProjectTechnologies technologies={project.technologies} label={dict.caseStudy.technologiesLabel(project.title)} />
          <div className="project-links">
            <Link className="button button-primary" href={href}>{dict.projects.readCaseStudy} <Arrow /></Link>
            <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">{dict.projects.github} <Arrow diagonal /><span className="sr-only"> — {dict.projects.sourceOnGithub(project.title)} {dict.a11y.newTab}</span></a>
          </div>
        </div>
      </div>
      <ProjectMedia image={project.heroImage} title={project.title} labels={dict.media} variant="feature" sizes="(max-width: 1280px) 100vw, 1184px" />
      {project.metrics?.length ? (
        <div className="featured-case-results">
          <p className="results-label">{dict.projects.featuredResultsLabel}</p>
          <ProjectMetrics metrics={project.metrics} />
          {project.resultsNote && <p className="results-note">{project.resultsNote}</p>}
        </div>
      ) : null}
    </article>
  );
}
