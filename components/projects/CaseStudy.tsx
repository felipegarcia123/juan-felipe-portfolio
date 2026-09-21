import Link from "next/link";
import type { Project, ProjectStep } from "@/types/project";
import { Arrow } from "@/components/Arrow";
import { ProjectMedia } from "./ProjectMedia";
import { ProjectMetrics } from "./ProjectMetrics";
import { ProjectTechnologies } from "./ProjectTechnologies";

type ContentSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  steps?: ProjectStep[];
};

function processSection({ architecture = [], methodology = [] }: Project): ContentSection {
  const title = architecture.length && methodology.length ? "Architecture / Methodology" : architecture.length ? "Architecture" : "Methodology";
  return { id: "approach", title, steps: [...architecture, ...methodology] };
}

export function CaseStudy({ project }: { project: Project }) {
  // Sections render only when projects.ts contains evidence for them.
  const sections: ContentSection[] = [
    { id: "overview", title: "Overview", paragraphs: project.overview },
    { id: "problem", title: "Problem", paragraphs: project.problem },
    { id: "solution", title: "Solution / Approach", paragraphs: project.solution },
    processSection(project),
  ].filter((section) => section.paragraphs?.length || section.steps?.length);
  const hasResults = Boolean(project.metrics?.length || project.insights?.length);
  const highlights = project.metrics?.filter((metric) => metric.highlight) ?? [];
  const contents = [
    ...sections.map(({ id, title }) => ({ id, title })),
    ...(hasResults ? [{ id: "results", title: "Results / Key Insights" }] : []),
    ...(project.technologies?.length ? [{ id: "technology", title: "Technology" }] : []),
    ...(project.limitations?.length ? [{ id: "limitations", title: "Limitations" }] : []),
  ];

  return (
    <main id="main">
      <section className="case-hero">
        <div className="container">
          <Link className="back-link" href="/#projects">← Selected work</Link>
          <p className="eyebrow">{project.category}</p>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
          <div className="button-row">
            <a className="button button-primary" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">View on GitHub <Arrow diagonal /><span className="sr-only"> (opens in new tab)</span></a>
            {project.demoUrl && <a className="button button-outline" href={project.demoUrl} target="_blank" rel="noopener noreferrer">Open live demo <Arrow diagonal /><span className="sr-only"> (opens in new tab)</span></a>}
          </div>
          <dl className="case-glance">
            {project.status && <div><dt>Status</dt><dd>{project.status}</dd></div>}
            {project.period && <div><dt>Period</dt><dd>{project.period}</dd></div>}
            {project.featured && <div><dt>Type</dt><dd>Featured case study</dd></div>}
            {project.technologies?.length ? <div><dt>Stack</dt><dd>{project.technologies.join(" · ")}</dd></div> : null}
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
        <ProjectMedia image={project.heroImage} title={project.title} variant="case" eager sizes="(max-width: 1280px) 100vw, 1184px" />
        {project.gallery?.length ? <div className="case-gallery">{project.gallery.map((image) => <ProjectMedia key={image.src} image={image} title={project.title} />)}</div> : null}
      </div>
      <div className="container case-layout">
        <nav className="case-nav" aria-label="Case study contents">
          <p className="eyebrow">In this case study</p>
          {contents.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
          <a href="#repository">Repository <Arrow diagonal /></a>
        </nav>
        <article className="case-body" aria-label={`${project.title} case study`}>
          {sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.steps?.length ? <ol className="case-steps">{section.steps.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.description}</p></li>)}</ol> : null}
            </section>
          ))}
          {hasResults && <section id="results" aria-labelledby="results-title">
            <h2 id="results-title">Results / Key Insights</h2>
            {project.resultsNote && <p className="case-disclaimer">{project.resultsNote}</p>}
            {project.metrics?.length ? <ProjectMetrics metrics={project.metrics} /> : null}
            {project.insights?.length ? <ul className="case-insights">{project.insights.map((insight) => <li key={insight}>{insight}</li>)}</ul> : null}
          </section>}
          {project.technologies?.length ? <section id="technology" aria-labelledby="technology-title"><h2 id="technology-title">Technology</h2><ProjectTechnologies technologies={project.technologies} title={project.title} withIcons /></section> : null}
          {project.limitations?.length ? <section id="limitations" aria-labelledby="limitations-title"><h2 id="limitations-title">Limitations</h2>{project.limitations.map((limitation) => <p key={limitation}>{limitation}</p>)}</section> : null}
          <section id="repository" className="repository-panel" aria-labelledby="repository-title">
            <p className="eyebrow">Source & implementation</p><h2 id="repository-title">Explore the repository.</h2>
            <p>Review the code and available project documentation on GitHub.</p>
            <div className="button-row">
              <a className="button button-primary" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">View on GitHub <Arrow diagonal /><span className="sr-only"> (opens in new tab)</span></a>
              {project.demoUrl && <a className="button button-secondary" href={project.demoUrl} target="_blank" rel="noopener noreferrer">Open live demo <Arrow diagonal /><span className="sr-only"> (opens in new tab)</span></a>}
            </div>
          </section>
          <div className="case-bottom"><Link href="/#more-projects">Explore more projects <Arrow /></Link></div>
        </article>
      </div>
    </main>
  );
}
