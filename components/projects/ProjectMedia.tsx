import Image from "next/image";
import type { ProjectImage } from "@/types/project";
import { Arrow } from "@/components/Arrow";
import type { Dictionary } from "@/lib/i18n";

type Props = {
  image?: ProjectImage;
  title: string;
  labels: Dictionary["media"];
  sizes?: string;
  /** card: fixed 16/10 frame, not interactive. feature/case: natural ratio with full-size link and caption. */
  variant?: "card" | "feature" | "case";
  eager?: boolean;
};

export function ProjectMedia({ image, title, labels, sizes = "(max-width: 800px) 100vw, 50vw", variant = "case", eager = false }: Props) {
  if (!image) {
    return (
      <div className={`project-media media-placeholder media-${variant}`} role="group" aria-label={labels.placeholderLabel(title)}>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
          <rect x="3.5" y="5.5" width="25" height="21" rx="2" />
          <path d="M4 11h24M8 8h1m3 0h1" />
        </svg>
        <span className="media-placeholder-title">{title}</span>
        <span className="media-placeholder-note">{labels.placeholder}</span>
      </div>
    );
  }

  const img = (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      className="project-image"
      {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
    />
  );

  if (variant === "card") {
    return <figure className="project-media media-card" data-tone={image.tone}><div className="media-frame">{img}</div></figure>;
  }

  return (
    <figure className={`project-media media-${variant}`} data-tone={image.tone}>
      <a className="media-image-link" href={image.src} target="_blank" rel="noopener noreferrer" aria-label={labels.openFullSize(image.alt)}>
        <span className="media-frame">{img}</span>
        <span className="media-expand">{labels.viewFullSize} <Arrow diagonal /></span>
      </a>
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  );
}
