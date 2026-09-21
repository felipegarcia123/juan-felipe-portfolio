import { getFeaturedProject, getMoreProjects } from "@/data/projects";
import { FeaturedProject } from "@/components/projects/FeaturedProject";
import { ProjectCard } from "@/components/projects/ProjectCard";
import type { Dictionary, Locale } from "@/lib/i18n";

type Props = { locale: Locale; dict: Dictionary };

export function SelectedWork({ locale, dict }: Props) {
  const project = getFeaturedProject(locale);
  if (!project) return null;
  return (
    <section id="projects" className="section projects" aria-labelledby="selected-work-title">
      <div className="container">
        <div className="section-heading">
          <div><p className="eyebrow">{dict.projects.selectedEyebrow}</p><h2 id="selected-work-title">{dict.projects.selectedTitle}</h2></div>
        </div>
        <FeaturedProject project={project} locale={locale} dict={dict} />
      </div>
    </section>
  );
}

export function MoreProjects({ locale, dict }: Props) {
  return (
    <section id="more-projects" className="section projects" aria-labelledby="more-projects-title">
      <div className="container">
        <div className="section-heading">
          <div><p className="eyebrow">{dict.projects.moreEyebrow}</p><h2 id="more-projects-title">{dict.projects.moreTitle}</h2></div>
          <p>{dict.projects.moreIntro}</p>
        </div>
        <div className="projects-grid">{getMoreProjects(locale).map((project) => <ProjectCard key={project.slug} project={project} locale={locale} dict={dict} />)}</div>
      </div>
    </section>
  );
}
