import Image from "next/image";
import { Fragment } from "react";
import { experience } from "@/data/experience";

export function Experience() {
  return <section id="experience" className="section experience" aria-labelledby="experience-title"><div className="container">
    <div className="section-heading"><div><p className="eyebrow">Professional experience</p><h2 id="experience-title">Real operations. Real impact.</h2></div><p>Putting data to work in<br className="desktop-break" /> telecommunications infrastructure.</p></div>
    {experience.map((item) => (
      <article key={item.company} className="experience-panel">
        <div className="experience-role">
          <span className="role-label">{item.sector}</span>
          {/* The heading names the company, so the logo is decorative. */}
          {item.logo && <Image className="experience-logo" src={item.logo.src} alt="" width={item.logo.width} height={item.logo.height} />}
          <h3>{item.company}</h3>
          <div className="experience-job"><p className="job-title">{item.role}</p><p className="experience-period"><time dateTime={item.start.dateTime}>{item.start.label}</time> – <time dateTime={item.end.dateTime}>{item.end.label}</time></p></div>
          <p>{item.description}</p>
        </div>
        <div className="experience-metrics">
          <dl>{item.metrics.map((metric) => <div key={metric.value}><dt>{metric.label.map((line, index) => <Fragment key={line}>{index > 0 && <br />}{line}</Fragment>)}</dt><dd>{metric.value}<span>{metric.unit}</span></dd></div>)}</dl>
          <div className="operations-note"><span className="small-cross" aria-hidden="true">+</span><div><h4>{item.focus.title}</h4><p>{item.focus.description}</p></div></div>
        </div>
      </article>
    ))}
  </div></section>;
}
