import { getCvHref } from "@/lib/cv";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { CreativeMobileMenu } from "@/components/sections/CreativeMobileMenu";
import { profile } from "@/data/profile";
import type { Dictionary, Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export function CreativeNavigation({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const links = [
    { label: dict.nav.work, href: localePath(locale, "/#projects") },
    { label: dict.nav.experience, href: localePath(locale, "/#experience") },
    { label: dict.nav.about, href: localePath(locale, "/#about") },
    { label: dict.nav.contact, href: localePath(locale, "/#contact") },
  ];
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return <header className="creative-nav">
    <div className="creative-nav-inner">
      <Link href={localePath(locale)} className="creative-brand" aria-label={dict.a11y.home}>
        <span className="creative-brand-mark" aria-hidden="true">JF</span>
        <span className="creative-brand-copy"><strong>Juan Felipe García</strong><small>Data &amp; AI</small></span>
      </Link>
      <nav className="creative-nav-links" aria-label={dict.a11y.mainNavigation}>
        {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
      <div className="creative-nav-actions">
        <a className="creative-nav-social" href={profile.links.github} {...external}>{dict.profile.github}<span aria-hidden="true">↗</span><span className="sr-only"> {dict.a11y.newTab}</span></a>
        <a className="creative-nav-cv" href={getCvHref(locale)} download type="application/pdf" hrefLang={locale}>{dict.profile.downloadCv}<span aria-hidden="true">↗</span></a>
        <LanguageSwitcher locale={locale} label={dict.a11y.languageSwitcher} />
        <ThemeToggle label={dict.a11y.themeToggle} />
      </div>
      <CreativeMobileMenu label={dict.nav.menu}>
        <nav aria-label={dict.a11y.mobileNavigation}>
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          <a href={profile.links.github} {...external}>{dict.profile.github}<span aria-hidden="true">↗</span></a>
          <a href={profile.links.linkedin} {...external}>{dict.profile.linkedin}<span aria-hidden="true">↗</span></a>
          <a href={getCvHref(locale)} download type="application/pdf" hrefLang={locale}>{dict.profile.downloadCv}<span aria-hidden="true">↗</span></a>
          <LanguageSwitcher locale={locale} label={dict.a11y.languageSwitcher} />
          <ThemeToggle label={dict.a11y.themeToggle} />
        </nav>
      </CreativeMobileMenu>
    </div>
  </header>;
}
