import Link from "next/link";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ProfileLinks } from "./ProfileLinks";

type Props = { locale: Locale; dict: Dictionary };

function NavigationLinks({ locale, dict }: Props) {
  const links = [
    { label: dict.nav.work, href: localePath(locale, "/#projects") },
    { label: dict.nav.experience, href: localePath(locale, "/#experience") },
    { label: dict.nav.about, href: localePath(locale, "/#about") },
  ];
  return links.map(({ label, href }) => <Link key={href} href={href}>{label}</Link>);
}

export function Header({ locale, dict }: Props) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href={localePath(locale)} className="wordmark" aria-label={dict.a11y.home}>JFG<span>.</span></Link>
        <nav className="desktop-nav" aria-label={dict.a11y.mainNavigation}><NavigationLinks locale={locale} dict={dict} /></nav>
        <div className="desktop-actions">
          <LanguageSwitcher locale={locale} label={dict.a11y.languageSwitcher} />
          <ProfileLinks locale={locale} dict={dict} navigation />
        </div>
        <details className="mobile-menu">
          <summary>{dict.nav.menu} <span aria-hidden="true">＋</span></summary>
          <nav aria-label={dict.a11y.mobileNavigation}>
            <NavigationLinks locale={locale} dict={dict} />
            <ProfileLinks locale={locale} dict={dict} navigation />
            <LanguageSwitcher locale={locale} label={dict.a11y.languageSwitcher} />
          </nav>
        </details>
      </div>
    </header>
  );
}
