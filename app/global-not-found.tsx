import type { Metadata } from "next";
import Link from "next/link";
import { en } from "@/lib/i18n/dictionaries/en";
import { es } from "@/lib/i18n/dictionaries/es";
import "./globals.css";

// Unmatched URLs outside /en and /es have no locale, so this page is bilingual.
export const metadata: Metadata = { title: `${en.meta.notFoundTitle} | ${es.meta.notFoundTitle}` };

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main id="main" className="container not-found">
          <p className="eyebrow">404</p>
          <h1>{en.notFound.title}</h1>
          <p lang="es">{es.notFound.title}</p>
          <p className="button-row">
            <Link className="button button-primary" href="/en">English</Link>
            <Link className="button button-secondary" href="/es" lang="es">Español</Link>
          </p>
        </main>
      </body>
    </html>
  );
}
