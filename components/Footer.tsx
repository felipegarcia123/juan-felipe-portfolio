import Link from "next/link";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return <footer className="site-footer"><div className="container footer-inner">
    <Link href={localePath(locale)} className="wordmark" aria-label={dict.a11y.home}>JFG<span>.</span></Link>
    <p>Juan Felipe García <span aria-hidden="true">/</span> {dict.footer.location}</p>
    <a href="#main">{dict.footer.backToTop} <span aria-hidden="true">↑</span></a>
  </div></footer>;
}
