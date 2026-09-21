import { featuredProject, moreProjects } from "@/data/projects";
import { FeaturedProject } from "@/components/projects/FeaturedProject";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function SelectedWork() {
  if (!featuredProject) return null;
  return (
    <section id="projects" className="section projects" aria-labelledby="selected-work-title">
      <div className="container">
        <div className="section-heading">
          <div><p className="eyebrow">Selected work</p><h2 id="selected-work-title">From prediction to a business decision.</h2></div>
        </div>
        <FeaturedProject project={featuredProject} />
      </div>
    </section>
  );
}

export function MoreProjects() {
  return (
    <section id="more-projects" className="section projects" aria-labelledby="more-projects-title">
      <div className="container">
        <div className="section-heading">
          <div><p className="eyebrow">More projects</p><h2 id="more-projects-title">More ways to put data to work.</h2></div>
          <p>Analytics, data engineering<br className="desktop-break" /> and applied AI.</p>
        </div>
        <div className="projects-grid">{moreProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
      </div>
    </section>
  );
}
