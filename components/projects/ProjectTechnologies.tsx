import { TechItem } from "@/components/TechIcon";

export function ProjectTechnologies({ technologies, label }: { technologies?: string[]; label: string }) {
  if (!technologies?.length) return null;
  return <ul className="tech-list" aria-label={label}>{technologies.map((technology) => <li key={technology}><TechItem name={technology} /></li>)}</ul>;
}
