import { technologyGroups } from "@/data/profile";
import { TechItem } from "@/components/TechIcon";
import type { Dictionary } from "@/lib/i18n";

export function About({ dict }: { dict: Dictionary }) {
  const { about } = dict;
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <div className="about-grid">
          <div><p className="eyebrow">{about.eyebrow}</p><h2 id="about-title">{about.titleLine1}<br />{about.titleLine2}</h2><p className="about-location">{about.location}</p></div>
          <div className="about-copy">{about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </div>
        <div className="about-toolkit" aria-labelledby="toolkit-title">
          <div className="section-heading"><div><p className="eyebrow">{about.toolkitEyebrow}</p><h3 id="toolkit-title">{about.toolkitTitle}</h3></div><p>{about.toolkitIntro}</p></div>
          <div className="toolkit-grid">{technologyGroups.map((group) => (
            <div key={group.key}>
              <h4>{dict.toolkit.groups[group.key]}</h4>
              <ul className="toolkit-list">{group.items.map((item) => <li key={item}><TechItem name={item} /></li>)}</ul>
            </div>
          ))}</div>
        </div>
      </div>
    </section>
  );
}
