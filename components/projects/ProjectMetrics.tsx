import type { ProjectMetric } from "@/types/project";

export function ProjectMetrics({ metrics }: { metrics: ProjectMetric[] }) {
  return <dl className="project-metrics">{metrics.map((metric) => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>;
}
