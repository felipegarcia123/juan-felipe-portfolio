import Link from "next/link";
import { ProfileLinks } from "./ProfileLinks";

const links = [
  { label: "Work", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
];

function NavigationLinks() {
  return links.map(({ label, href }) => <Link key={label} href={href}>{label}</Link>);
}

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="wordmark" aria-label="Juan Felipe García home">JFG<span>.</span></Link>
        <nav className="desktop-nav" aria-label="Main navigation"><NavigationLinks /></nav>
        <div className="desktop-actions"><ProfileLinks navigation /></div>
        <details className="mobile-menu">
          <summary>Menu <span aria-hidden="true">＋</span></summary>
          <nav aria-label="Mobile navigation"><NavigationLinks /><ProfileLinks navigation /></nav>
        </details>
      </div>
    </header>
  );
}
