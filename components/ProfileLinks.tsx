import Link from "next/link";
import { profile } from "@/data/profile";
import { Arrow } from "./Arrow";

type ProfileLink = { label: string; href: string; kind: "external" | "email" | "download" };

/** Confirmed profile links only. Links without a configured value are omitted. */
export function getProfileLinks({ includeEmail = false, includeCv = false } = {}): ProfileLink[] {
  const { github, linkedin, email, cv } = profile.links;
  const candidates: { label: string; href: string | null; kind: ProfileLink["kind"] }[] = [
    { label: "GitHub", href: github, kind: "external" },
    { label: "LinkedIn", href: linkedin, kind: "external" },
    ...(includeEmail ? [{ label: "Email", href: email ? `mailto:${email}` : null, kind: "email" as const }] : []),
    ...(includeCv ? [{ label: "Download CV", href: cv, kind: "download" as const }] : []),
  ];
  return candidates.filter((link): link is ProfileLink => Boolean(link.href));
}

export function ProfileLinks({ includeEmail = false, navigation = false }: { includeEmail?: boolean; navigation?: boolean }) {
  const links = getProfileLinks({ includeEmail, includeCv: !navigation });

  return <div className="profile-links">{links.map(({ label, href, kind }) => (
    <a key={label} href={href} className={kind === "download" ? "cv-link" : undefined}
      {...(kind === "download" ? { download: true } : {})}
      {...(kind === "external" ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {label}<Arrow diagonal={kind !== "download"} />{kind === "external" && <span className="sr-only"> (opens in new tab)</span>}
    </a>
  ))}{navigation && <Link className="nav-contact" href="/#contact">Contact <Arrow /></Link>}</div>;
}
