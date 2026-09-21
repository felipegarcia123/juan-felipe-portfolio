import { TechItem } from "@/components/TechIcon";

export function ProjectTechnologies({ technologies, title, withIcons = false }: { technologies?: string[]; title: string; withIcons?: boolean }) {
  if (!technologies?.length) return null;
  if (withIcons) {
    return <ul className="tech-list" aria-label={`${title} technologies`}>{technologies.map((technology) => <li key={technology}><TechItem name={technology} /></li>)}</ul>;
  }
  return <ul className="tags" aria-label={`${title} technologies`}>{technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>;
}
