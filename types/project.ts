export type ProjectMetric = {
  value: string;
  label: string;
  /** Also shown in the case-study hero summary. */
  highlight?: boolean;
};

export type ProjectImage = {
  src: `/projects/${string}`;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** Dominant screenshot background, used to frame letterboxed images. */
  tone?: "light" | "dark";
};

export type ProjectStep = {
  title: string;
  description: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  repositoryUrl: string;
  demoUrl?: string;
  featured?: boolean;
  period?: string;
  status?: string;
  heroImage?: ProjectImage;
  gallery?: ProjectImage[];
  overview?: string[];
  problem?: string[];
  solution?: string[];
  methodology?: ProjectStep[];
  architecture?: ProjectStep[];
  metrics?: ProjectMetric[];
  resultsNote?: string;
  insights?: string[];
  technologies?: string[];
  limitations?: string[];
};
