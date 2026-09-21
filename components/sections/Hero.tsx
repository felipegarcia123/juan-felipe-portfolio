import { Arrow } from "@/components/Arrow";

const steps = [
  { title: "Data", description: "Understand the problem" },
  { title: "Models", description: "Find the signal" },
  { title: "Decisions", description: "Make it actionable" },
  { title: "Impact", description: "Measure what matters" },
];

export function Hero() {
  return <section className="hero" aria-labelledby="hero-title"><div className="container">
    <div className="hero-topline"><p className="eyebrow">Data × Analytics × AI</p><span className="location">Bogotá, Colombia</span></div>
    <h1 id="hero-title">Juan Felipe García<span className="name-dot">.</span></h1>
    <div className="hero-content">
      <h2>Building data and AI solutions that turn complex problems into <span>measurable impact.</span></h2>
      <div className="hero-intro"><p className="hero-positioning">Computer Science &amp; Artificial Intelligence professional focused on Data Science, Analytics and Applied AI.</p><p>I build end-to-end solutions that connect data, machine learning, analytics and applied AI with real business decisions.</p>
        <div className="button-row"><a className="button button-primary" href="#projects">View Projects <Arrow /></a><a className="button button-outline" href="#contact">Get in Touch <Arrow diagonal /></a></div>
      </div>
    </div>
    <ol className="process" aria-label="From data to impact">{steps.map((step, index) => <li key={step.title}><span className="process-number">0{index + 1}</span><div><span className="process-title">{step.title}</span><span className="process-description">{step.description}</span></div>{index < steps.length - 1 && <Arrow />}</li>)}</ol>
  </div></section>;
}
