import { getCvHref } from "@/lib/cv";
import { profile } from "@/data/profile";
import type { Dictionary, Locale } from "@/lib/i18n";
import Image from "next/image";
import { Arrow } from "@/components/Arrow";

export function CreativeHero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const copy = dict.creative.hero;
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;
  return <section className="cv2-hero" aria-labelledby="creative-title">
    <div className="cv2-container cv2-hero-layout">
      <div className="cv2-hero-copy">
        
        <p className="cv2-role"><span className="cv2-role-mark" aria-hidden="true" />{locale === "es" ? "Datos e inteligencia artificial" : "Data & artificial intelligence"}<span className="cv2-role-location">{dict.hero.location}</span></p>
        <h1 id="creative-title">{profile.name}</h1>
        <p className="cv2-hero-specialties">Data Science · AI Engineering · Data Analytics</p>
        <p className="cv2-hero-summary">{copy.summary}</p>
        <div className="cv2-hero-actions">
          <a className="cv2-button cv2-button-primary" href="#projects">{copy.viewWork}<Arrow /></a>
          <a className="cv2-button cv2-button-secondary" href={getCvHref(locale)} download type="application/pdf" hrefLang={locale}>{dict.profile.downloadCv}<Arrow diagonal /></a>
        </div>
        <div className="cv2-hero-social" aria-label={dict.a11y.mainNavigation}>
          <a href={profile.links.github} {...external}>{dict.profile.github}<span aria-hidden="true">↗</span><span className="sr-only"> {dict.a11y.newTab}</span></a>
          <a href={profile.links.linkedin} {...external}>{dict.profile.linkedin}<span aria-hidden="true">↗</span><span className="sr-only"> {dict.a11y.newTab}</span></a>
        </div>
      </div>
      <div className="cv2-hero-visual">
        <Image
          className="cv2-hero-portrait"
          src="/images/Subject.png"
          alt={locale === "es" ? "Retrato de Juan Felipe García" : "Portrait of Juan Felipe García"}
          width={990}
          height={1366}
          priority
          sizes="(max-width: 760px) 90vw, (max-width: 1100px) 48vw, 540px"
        />
      </div>
      
    </div>
  </section>;
}
