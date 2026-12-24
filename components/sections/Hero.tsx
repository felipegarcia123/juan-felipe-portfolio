import { getCvHref } from "@/lib/cv";
import type { Dictionary, Locale } from "@/lib/i18n";
import { Arrow } from "@/components/Arrow";

function SystemMap({ flow, label }: { flow: string[]; label: string }) {
  return <figure className="system-map" aria-label={label}>
    <div className="map-topline"><span>DATA → INTELLIGENCE → ACTION</span><span>BOG / 04</span></div>
    <svg className="map-path" viewBox="0 0 620 330" role="img" aria-label={label}>
      <path className="map-track" d="M64 70H215C253 70 245 154 288 154H418C460 154 430 248 494 248H558" />
      <path className="map-signal" d="M64 70H215C253 70 245 154 288 154H418C460 154 430 248 494 248H558" />
      {[[64,70], [215,70], [288,154], [418,154], [558,248]].map(([x,y], index) => <g key={index} className={`map-point map-point-${index + 1}`} transform={`translate(${x} ${y})`}><circle r="11" /><circle r="3" /></g>)}
      <text x="64" y="35">INPUT</text><text x="288" y="117">TRANSFORM</text><text x="558" y="213" textAnchor="end">OUTPUT</text>
    </svg>
    <ol className="map-labels">{flow.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span><b>{item}</b></li>)}</ol>
    <figcaption>{label}</figcaption>
  </figure>;
}

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { hero } = dict;
  return <section className="hero" aria-labelledby="hero-title">
    <div className="container hero-grid">
      <div className="hero-copy">
        <p className="hero-role"><span>{hero.eyebrow}</span><i aria-hidden="true" />{hero.location}</p>
        <h1 id="hero-title">{hero.headline}<br /><em>{hero.headlineAccent}</em></h1>
        <p className="hero-positioning">{hero.positioning}</p>
        <p className="hero-intro">{hero.intro}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">{hero.viewProjects}<Arrow /></a>
          <a className="button button-quiet" href={getCvHref(locale)} download type="application/pdf" hrefLang={locale}>{dict.profile.downloadCv}<Arrow diagonal /></a>
        </div>
        <p className="hero-scroll"><span aria-hidden="true">↓</span>{dict.showcase.explorerTitle}</p>
      </div>
      <div className="hero-visual"><SystemMap flow={hero.flow} label={hero.flowLabel} /></div>
      <div className="hero-foot"><span>JUAN FELIPE GARCÍA</span><span>BUILDING ACROSS THE DATA STACK</span><span>CO · 04.6° N / 74.1° W</span></div>
    </div>
  </section>;
}
