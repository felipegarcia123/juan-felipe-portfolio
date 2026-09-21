import type { Locale } from "@/lib/i18n/config";

export type ProjectMetric = {
  value: string;
  label: string;
  /** Also shown in the case-study hero summary. */
  highlight?: boolean;
};

export type ProjectStep = {
  title: string;
  description: string;
};

export type ProjectComparison = {
  columns: string[];
  rows: string[][];
  note?: string;
};

/** Language-independent image file facts. */
export type ProjectImageFile = {
  src: `/projects/${string}`;
  width: number;
  height: number;
  /** Dominant screenshot background, used to frame letterboxed images. */
  tone?: "light" | "dark";
};

export type ProjectImageText = {
  alt: string;
  caption?: string;
};

export type ProjectImage = ProjectImageFile & ProjectImageText;

/** Everything in a project that is written in a specific language. */
export type ProjectCopy = {
  category: string;
  description: string;
  status?: string;
  /** Prominent notice shown in the case-study hero. */
  notice?: string;
  period?: string;
  overview?: string[];
  problem?: string[];
  solution?: string[];
  methodology?: ProjectStep[];
  architecture?: ProjectStep[];
  metrics?: ProjectMetric[];
  resultsNote?: string;
  /** Replaces the default "Results / Key insights" heading when the section holds facts, not results. */
  resultsTitle?: string;
  comparison?: ProjectComparison;
  insights?: string[];
  limitations?: string[];
  heroImage?: ProjectImageText;
  gallery?: ProjectImageText[];
};

/** Source record: shared facts plus one ProjectCopy per locale. */
export type ProjectSource = {
  slug: string;
  title: string;
  repositoryUrl: string;
  demoUrl?: string;
  featured?: boolean;
  technologies?: string[];
  heroImage?: ProjectImageFile;
  gallery?: ProjectImageFile[];
  copy: Record<Locale, ProjectCopy>;
};

/** A project resolved for one locale, as consumed by components. */
export type Project = Omit<ProjectSource, "copy" | "heroImage" | "gallery"> &
  Omit<ProjectCopy, "heroImage" | "gallery"> & {
    heroImage?: ProjectImage;
    gallery?: ProjectImage[];
  };
