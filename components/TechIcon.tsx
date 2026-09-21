import { technologyIcons } from "@/data/technologies";

/** Monochrome technology mark, or nothing when no legitimate icon source exists. */
export function TechIcon({ name }: { name: string }) {
  const icon = technologyIcons[name];
  if (!icon) return null;
  return (
    <svg className="tech-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d={icon.path} />
    </svg>
  );
}

export function TechItem({ name }: { name: string }) {
  return <span className="tech-item"><TechIcon name={name} /><span>{name}</span></span>;
}
