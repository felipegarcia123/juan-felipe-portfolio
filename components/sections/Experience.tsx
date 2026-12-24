import Image from "next/image";
import { getExperience } from "@/data/experience";
import type { Dictionary, Locale } from "@/lib/i18n";

export function Experience({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return <section id="experience" className="section experience" aria-labelledby="experience-title"><div className="container">
    <div className="section-heading"><div><h2 id="experience-title">{dict.experience.title}</h2></div><p>{dict.experience.intro}</p></div>
    {getExperience(locale).map((item) => (
      <article key={item.company} className="experience-panel">
        <div className="experience-role">
          <span className="role-label">{item.sector}</span>
          {/* The heading names the company, so the logo is decorative. */}
          {item.logo && <Image className="experience-logo" src={item.logo.src} alt="" width={item.logo.width} height={item.logo.height} />}
          <h3>{item.company}</h3>
          <div className="experience-job">
            <p className="job-title">{item.role}</p>
            <p className="experience-period"><time dateTime={item.start}>{item.startLabel}</time> – <time dateTime={item.end}>{item.endLabel}</time> · {item.location}</p>
          </div>
          <ul className="experience-highlights">{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
        </div>
        <div className="experience-metrics">
          <dl>{item.metrics.map((metric, index) => (
            <div className="experience-impact" key={metric.value}>
              <dt><ImpactMark kind={metric.icon}/><span>{item.metricLabels[index]}</span></dt>
              <dd>{metric.value}<span>{metric.unit}</span></dd>
            </div>
          ))}</dl>
          <div className="operations-note"><span className="small-cross" aria-hidden="true">+</span><div><h4>{item.focus.title}</h4><p>{item.focus.description}</p></div></div>
        </div>
      </article>
    ))}
  </div></section>;
}

function ImpactMark({ kind }: { kind: "time" | "place" }) {
  return kind === "time" ? <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6M12 2v3"/></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="7" r="2.5"/><circle cx="18" cy="7" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.2 8.3 10.6 15M15.8 8.3 13.4 15M8.5 7h7"/></svg>;
}
