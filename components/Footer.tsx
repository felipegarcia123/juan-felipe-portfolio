import Link from "next/link";

export function Footer() {
  return <footer className="site-footer"><div className="container footer-inner">
    <Link href="/" className="wordmark" aria-label="Juan Felipe García home">JFG<span>.</span></Link>
    <p>Juan Felipe García <span aria-hidden="true">/</span> Bogotá, Colombia</p>
    <a href="#main">Back to top <span aria-hidden="true">↑</span></a>
  </div></footer>;
}
