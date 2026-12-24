import Link from "next/link";
import type { Project, ProjectStep } from "@/types/project";
import { Arrow } from "@/components/Arrow";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { ProjectMedia } from "./ProjectMedia";
import { ProjectMetrics } from "./ProjectMetrics";
import { ProjectTechnologies } from "./ProjectTechnologies";
import { TechItem } from "@/components/TechIcon";

type ContentSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  steps?: ProjectStep[];
};

function processTitle({ architecture = [], methodology = [] }: Project, labels: Dictionary["caseStudy"]["sections"]) {
  if (architecture.length && methodology.length) return labels.architectureMethodology;
  return architecture.length ? labels.architecture : labels.methodology;
}

export function CaseStudy({ project, locale, dict }: { project: Project; locale: Locale; dict: Dictionary }) {
  const labels = dict.caseStudy;
  const newTab = <span className="sr-only"> {dict.a11y.newTab}</span>;
  // Sections render only when the project data contains evidence for them.
  const sections: ContentSection[] = [
    { id: "overview", title: labels.sections.overview, paragraphs: project.overview },
    { id: "problem", title: labels.sections.problem, paragraphs: project.problem },
    { id: "solution", title: labels.sections.solution, paragraphs: project.solution },
    { id: "approach", title: processTitle(project, labels.sections), steps: [...(project.architecture ?? []), ...(project.methodology ?? [])] },
  ].filter((section) => section.paragraphs?.length || section.steps?.length);
  const hasResults = Boolean(project.metrics?.length || project.insights?.length || project.comparison);
  const resultsTitle = project.resultsTitle ?? labels.sections.results;
  const highlights = project.metrics?.filter((metric) => metric.highlight) ?? [];
  const contents = [
    ...sections.map(({ id, title }) => ({ id, title })),
    ...(hasResults ? [{ id: "results", title: resultsTitle }] : []),
    ...(project.technologies?.length ? [{ id: "technology", title: labels.sections.technology }] : []),
    ...(project.limitations?.length ? [{ id: "limitations", title: labels.sections.limitations }] : []),
  ];

  return (
    <main id="main">
      <section className="case-hero">
        <div className="container">
          <Link className="back-link" href={localePath(locale, "/#projects")}>{labels.back}</Link>
          <p className="eyebrow">{project.category}</p>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
          {project.notice && <p className="case-notice">{project.notice}</p>}
          <div className="button-row">
            <a className="button button-primary" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">{labels.viewOnGithub} <Arrow diagonal />{newTab}</a>
            {project.demoUrl && <a className="button button-outline" href={project.demoUrl} target="_blank" rel="noopener noreferrer">{labels.openDemo} <Arrow diagonal />{newTab}</a>}
          </div>
          <dl className="case-glance">
            {project.status && <div><dt>{labels.glance.status}</dt><dd>{project.status}</dd></div>}
            {project.period && <div><dt>{labels.glance.period}</dt><dd>{project.period}</dd></div>}
            {project.featured && <div><dt>{labels.glance.type}</dt><dd>{labels.featured}</dd></div>}
            {project.technologies?.length ? <div><dt>{labels.glance.stack}</dt><dd className="case-glance-stack">{project.technologies.map((technology) => <TechItem key={technology} name={technology}/>)}</dd></div> : null}
          </dl>
          {highlights.length ? (
            <div className="case-highlights">
              <ProjectMetrics metrics={highlights} />
              {project.resultsNote && <p className="case-highlights-note">{project.resultsNote}</p>}
            </div>
          ) : null}
        </div>
      </section>
      <div className="container case-media">
        <ProjectMedia image={project.heroImage} title={project.title} labels={dict.media} variant="case" eager sizes="(max-width: 1280px) 100vw, 1184px" />
        {project.gallery?.length ? (
          <div className="case-gallery">
            {project.gallery.map((image) => <ProjectMedia key={image.src} image={image} title={project.title} labels={dict.media} sizes="(max-width: 560px) 100vw, 580px" />)}
          </div>
        ) : null}
      </div>
      <div className="container case-layout">
        <nav className="case-nav" aria-label={labels.contents}>
          <p className="eyebrow">{labels.contents}</p>
          {contents.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
          <a href="#repository">{labels.sections.repository} <Arrow diagonal /></a>
        </nav>
        <article className="case-body" aria-label={labels.caseStudyLabel(project.title)}>
          {sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.steps?.length ? <ol className="case-steps">{section.steps.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.description}</p></li>)}</ol> : null}
            </section>
          ))}
          {hasResults && <section id="results" aria-labelledby="results-title">
            <h2 id="results-title">{resultsTitle}</h2>
            {project.resultsNote && <p className="case-disclaimer">{project.resultsNote}</p>}
            {project.metrics?.length ? <ProjectMetrics metrics={project.metrics} /> : null}
            {project.comparison && (
              <figure className="case-comparison">
                <div className="table-scroll" role="region" aria-labelledby="comparison-caption" tabIndex={0}>
                  <table>
                    <caption id="comparison-caption">{project.comparison.note}</caption>
                    <thead><tr>{project.comparison.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
                    <tbody>{project.comparison.rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th key={index} scope="row">{cell}</th> : <td key={index}>{cell}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              </figure>
            )}
            {project.insights?.length ? <ul className="case-insights">{project.insights.map((insight) => <li key={insight}>{insight}</li>)}</ul> : null}
          </section>}
          {project.technologies?.length ? <section id="technology" aria-labelledby="technology-title"><h2 id="technology-title">{labels.sections.technology}</h2><ProjectTechnologies technologies={project.technologies} label={labels.technologiesLabel(project.title)} /></section> : null}
          {project.limitations?.length ? <section id="limitations" aria-labelledby="limitations-title"><h2 id="limitations-title">{labels.sections.limitations}</h2><ul className="case-limitations">{project.limitations.map((limitation) => <li key={limitation}>{limitation}</li>)}</ul></section> : null}
          <section id="repository" className="repository-panel" aria-labelledby="repository-title">
            <p className="eyebrow">{labels.sourceEyebrow}</p><h2 id="repository-title">{labels.repositoryTitle}</h2>
            <p>{labels.repositoryText}</p>
            <div className="button-row">
              <a className="button button-primary" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">{labels.viewOnGithub} <Arrow diagonal />{newTab}</a>
              {project.demoUrl && <a className="button button-secondary" href={project.demoUrl} target="_blank" rel="noopener noreferrer">{labels.openDemo} <Arrow diagonal />{newTab}</a>}
            </div>
          </section>
          <div className="case-bottom"><Link href={localePath(locale, "/#more-projects")}>{labels.moreProjects} <Arrow /></Link></div>
        </article>
      </div>
    </main>
  );
}
