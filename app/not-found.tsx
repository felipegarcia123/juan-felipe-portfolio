import Link from "next/link";

export default function NotFound() {
  return <main id="main" className="container not-found"><p className="eyebrow">404 / Page not found</p><h1>This page isn’t here.</h1><p>Explore the projects or return to the portfolio.</p><Link className="button button-primary" href="/#projects">View Projects</Link></main>;
}
