import type { Dictionary } from "@/lib/i18n";
import { Arrow } from "@/components/Arrow";

export function ProjectTransition({ dict }: { dict: Dictionary }) {
  const copy = dict.creative.bridge;
  return <div className="cv2-bridge">
    <div className="cv2-container cv2-bridge-inner">
      <span className="cv2-bridge-line" aria-hidden="true" />
      <p className="cv2-eyebrow">{copy.eyebrow}</p>
      <p className="cv2-bridge-title">{copy.title}</p>
      <a href="#fraudstream">{copy.link}<Arrow /></a>
    </div>
  </div>;
}
