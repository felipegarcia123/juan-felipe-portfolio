import { technologyGroups } from "@/data/profile";
import { TechItem } from "@/components/TechIcon";

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <div className="about-grid">
          <div><p className="eyebrow">About me</p><h2 id="about-title">Start with a problem.<br />Build toward an outcome.</h2><p className="about-location">Based in Bogotá, Colombia</p></div>
          <div className="about-copy">
            <p>I’m Juan Felipe, a Computer Science and Artificial Intelligence student focused on Data Science, Analytics and Applied AI.</p>
            <p>My work connects the full journey: understanding a problem, working with data, building a solution and turning the results into a useful decision, automation or product.</p>
            <p>From fiber infrastructure operations to banking analytics, I care about what a solution makes possible—and how its impact is measured.</p>
          </div>
        </div>
        <div className="about-toolkit" aria-labelledby="toolkit-title">
          <div className="section-heading"><div><p className="eyebrow">Technical toolkit</p><h3 id="toolkit-title">The tools behind the work.</h3></div><p>Selected for the problem at hand.</p></div>
          <div className="toolkit-grid">{technologyGroups.map((group) => <div key={group.title}><h4>{group.title}</h4><ul className="toolkit-list">{group.items.map((item) => <li key={item}><TechItem name={item} /></li>)}</ul></div>)}</div>
        </div>
      </div>
    </section>
  );
}
