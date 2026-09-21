import Link from "next/link";
import type { Project } from "@/types/project";
import { Arrow } from "@/components/Arrow";
import { ProjectMedia } from "./ProjectMedia";
import { ProjectTechnologies } from "./ProjectTechnologies";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <ProjectMedia image={project.heroImage} title={project.title} variant="card" sizes="(max-width: 560px) 100vw, (max-width: 1280px) 50vw, 580px" />
      <div className="project-card-content">
        <div className="project-label-row">
          <p className="eyebrow">{project.category}</p>
          {project.status && <span className="project-status">{project.status}</span>}
        </div>
        {/* The title link is stretched over the whole card; GitHub stays independently focusable. */}
        <h3><Link className="card-link" href={`/projects/${project.slug}`}>{project.title}</Link></h3>
        <p className="project-description">{project.description}</p>
        <ProjectTechnologies technologies={project.technologies} title={project.title} />
        <div className="project-links">
          <span className="card-cta" aria-hidden="true">Explore project <Arrow /></span>
          <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">GitHub <Arrow diagonal /><span className="sr-only"> — {project.title} source (opens in new tab)</span></a>
        </div>
      </div>
    </article>
  );
}
