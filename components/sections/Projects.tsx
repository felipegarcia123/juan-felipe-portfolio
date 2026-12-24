import { flagshipProjects } from "@/data/showcase";
import { ProjectExplorer, ShowcaseCard } from "@/components/sections/ProjectExplorer";
import { TechnologyExplorer } from "@/components/sections/TechnologyExplorer";
import type { Dictionary, Locale } from "@/lib/i18n";

export function SelectedWork({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return <section id="projects" className="section selected-work" aria-labelledby="selected-work-title">
    <div className="container">
      <div className="section-heading selected-heading"><div><h2 id="selected-work-title">{dict.showcase.selectedTitle}</h2><p>{dict.showcase.selectedIntro}</p></div></div>
      <div className="flagship-grid">{flagshipProjects.map((project, index) => <div className={`flagship-slot flagship-slot-${index + 1}`} key={project.id}><ShowcaseCard project={project} locale={locale} copyText={dict.showcase} githubLabel={dict.profile.github} newTabLabel={dict.a11y.newTab} idPrefix="project-" /></div>)}</div>
    </div>
  </section>;
}

export function MoreProjects({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return <>
    <ProjectExplorer locale={locale} copyText={dict.showcase} githubLabel={dict.profile.github} newTabLabel={dict.a11y.newTab} />
    <TechnologyExplorer locale={locale} copyText={dict.showcase} />
  </>;
}
