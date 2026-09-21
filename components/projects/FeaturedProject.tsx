import Link from "next/link";
import type { Project } from "@/types/project";
import { Arrow } from "@/components/Arrow";
import { ProjectMedia } from "./ProjectMedia";
import { ProjectMetrics } from "./ProjectMetrics";
import { ProjectTechnologies } from "./ProjectTechnologies";

export function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="featured-case">
      <div className="featured-case-intro">
        <div className="featured-case-summary">
          <p className="eyebrow">{project.category}</p>
          <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
          <p className="featured-problem">{project.problem?.[0] ?? project.description}</p>
        </div>
        <div className="featured-case-actions">
          <ProjectTechnologies technologies={project.technologies} title={project.title} />
          <div className="project-links">
            <Link className="button button-primary" href={`/projects/${project.slug}`}>Read case study <Arrow /></Link>
            <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">GitHub <Arrow diagonal /><span className="sr-only"> — {project.title} source (opens in new tab)</span></a>
          </div>
        </div>
      </div>
      <ProjectMedia image={project.heroImage} title={project.title} variant="feature" sizes="(max-width: 1280px) 100vw, 1184px" />
      {project.metrics?.length ? (
        <div className="featured-case-results">
          <p className="results-label">Model evaluation & campaign simulation</p>
          <ProjectMetrics metrics={project.metrics} />
          {project.resultsNote && <p className="results-note">{project.resultsNote}</p>}
        </div>
      ) : null}
    </article>
  );
}
