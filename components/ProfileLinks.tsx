import Link from "next/link";
import { profile } from "@/data/profile";
import { getCvHref } from "@/lib/cv";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { Arrow } from "./Arrow";

type Props = { locale: Locale; dict: Dictionary; includeEmail?: boolean; navigation?: boolean };

export function ProfileLinks({ locale, dict, includeEmail = false, navigation = false }: Props) {
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;
  const newTab = <span className="sr-only"> {dict.a11y.newTab}</span>;
  const cvHref = getCvHref(locale);

  return (
    <div className="profile-links">
      <a href={profile.links.github} {...external}>{dict.profile.github}<Arrow diagonal />{newTab}</a>
      <a href={profile.links.linkedin} {...external}>{dict.profile.linkedin}<Arrow diagonal />{newTab}</a>
      {includeEmail && <a href={`mailto:${profile.links.email}`}>{dict.profile.email}<Arrow diagonal /><span className="sr-only"> {profile.links.email}</span></a>}
      {!navigation && (
        <a href={cvHref} className="cv-link" download type="application/pdf" hrefLang={locale}>
          {dict.profile.downloadCv}<span className="sr-only"> ({dict.profile.cvFormat})</span><Arrow />
        </a>
      )}
      {navigation && <Link className="nav-contact" href={localePath(locale, "/#contact")}>{dict.nav.contact} <Arrow /></Link>}
    </div>
  );
}
