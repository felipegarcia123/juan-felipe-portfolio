import { TechItem } from "@/components/TechIcon";

export function ProjectTechnologies({ technologies, label, withIcons = false }: { technologies?: string[]; label: string; withIcons?: boolean }) {
  if (!technologies?.length) return null;
  if (withIcons) {
    return <ul className="tech-list" aria-label={label}>{technologies.map((technology) => <li key={technology}><TechItem name={technology} /></li>)}</ul>;
  }
  return <ul className="tags" aria-label={label}>{technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>;
}
