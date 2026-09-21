import { Arrow } from "@/components/Arrow";
import { getCvHref } from "@/lib/cv";
import type { Dictionary, Locale } from "@/lib/i18n";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { hero } = dict;
  return <section className="hero" aria-labelledby="hero-title"><div className="container">
    <div className="hero-topline"><p className="eyebrow">{hero.eyebrow}</p><span className="location">{hero.location}</span></div>
    <h1 id="hero-title">Juan Felipe García<span className="name-dot">.</span></h1>
    <div className="hero-content">
      <h2>{hero.headline} <span>{hero.headlineAccent}</span></h2>
      <div className="hero-intro"><p className="hero-positioning">{hero.positioning}</p><p>{hero.intro}</p>
        <div className="button-row">
          <a className="button button-primary" href="#projects">{hero.viewProjects} <Arrow /></a>
          <a className="button button-outline" href="#contact">{hero.getInTouch} <Arrow diagonal /></a>
          <a className="button button-outline" href={getCvHref(locale)} download type="application/pdf" hrefLang={locale}>
            {dict.profile.downloadCv}<span className="sr-only"> ({dict.profile.cvFormat})</span> <Arrow />
          </a>
        </div>
      </div>
    </div>
    <ol className="process" aria-label={hero.processLabel}>{hero.process.map((step, index) => <li key={step.title}><span className="process-number">0{index + 1}</span><div><span className="process-title">{step.title}</span><span className="process-description">{step.description}</span></div>{index < hero.process.length - 1 && <Arrow />}</li>)}</ol>
  </div></section>;
}
