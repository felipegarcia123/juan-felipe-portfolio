import Link from "next/link";
import { lang } from "next/root-params";
import { defaultLocale, getDictionary, isLocale, localePath } from "@/lib/i18n";

export default async function NotFound() {
  const value = await lang();
  const locale = isLocale(value) ? value : defaultLocale;
  const dict = getDictionary(locale);
  return (
    <main id="main" className="container not-found">
      <p className="eyebrow">{dict.notFound.eyebrow}</p>
      <h1>{dict.notFound.title}</h1>
      <p>{dict.notFound.text}</p>
      <Link className="button button-primary" href={localePath(locale, "/#projects")}>{dict.notFound.cta}</Link>
    </main>
  );
}
