"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { localeNames, locales, type Locale } from "@/lib/i18n/config";

/** EN · ES switcher. Keeps the current page (and section hash) when changing language. */
export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() ?? `/${locale}`;
  const router = useRouter();
  const rest = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "");

  function keepHash(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (!window.location.hash) return;
    event.preventDefault();
    router.push(href + window.location.hash);
  }

  return (
    <div className="lang-switch" role="group" aria-label={label}>
      {locales.map((option, index) => {
        const href = `/${option}${rest}`;
        return (
          <span key={option} className="lang-switch-item">
            {index > 0 && <span className="lang-switch-separator" aria-hidden="true">·</span>}
            <Link href={href} hrefLang={option} lang={option} aria-label={localeNames[option]}
              aria-current={option === locale ? "true" : undefined} onClick={(event) => keepHash(event, href)}>
              {option.toUpperCase()}
            </Link>
          </span>
        );
      })}
    </div>
  );
}
