"use client";

import { useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { Arrow } from "@/components/Arrow";

export function FraudStreamFeature({ copy, newTabLabel, locale }: {
  copy: Dictionary["creative"]["fraud"];
  newTabLabel: string;
  locale: Locale;
}) {
  const [active, setActive] = useState(0);
  const stage = copy.stages[active];
  const metrics = locale === "es"
    ? ["6,36 M", "0,3560", "74,07%", "23,96%"]
    : ["6.36M", "0.3560", "74.07%", "23.96%"];
  const metricLabels = locale === "es"
    ? ["Transacciones", "Average precision", "Precision", "Recall"]
    : ["Transactions", "Average precision", "Precision", "Recall"];
  return <section id="fraudstream" className="cv2-fraud section" aria-labelledby="fraudstream-title">
    <div className="container">
      <div className="cv2-fraud-heading">
        <div>
          <p className="cv2-eyebrow"><span className="cv2-live-dot" aria-hidden="true" />{copy.eyebrow}</p>
          <h2 id="fraudstream-title">{copy.featureTitle}</h2>
        </div>
        <p>{copy.intro}</p>
      </div>

      <div className="fraud-case-grid">
        <div className="fraud-case-stages">
          <p className="fraud-stage-caption">{copy.architectureLabel}</p>
          <ol className="fraud-stage-list" aria-label={copy.pipelineLabel}>
            {copy.stages.map((item, index) => <li key={item.label}>
              <button type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
                <span>{String(index + 1).padStart(2, "0")}</span>{item.label}
              </button>
            </li>)}
          </ol>
        </div>
        <div className="fraud-stage-detail" aria-live="polite" aria-atomic="true">
          <span className="fraud-detail-index">{copy.currentStage} · {String(active + 1).padStart(2, "0")} / {String(copy.stages.length).padStart(2, "0")}</span>
          <h3>{stage.title}</h3>
          <p className="fraud-detail-body">{stage.body}</p>
          <div className="fraud-detail-output"><span>{copy.stageOutput}</span><strong>{stage.output}</strong></div>
        </div>
      </div>

      <div className="fraud-metrics" aria-label={copy.metricsLabel}>
        {metrics.map((value, index) => <div className={index === 0 ? "fraud-dataset-stat" : "fraud-metric"} key={metricLabels[index]}>
          <strong>{value}</strong>
          <span>{metricLabels[index]}{index > 0 && <small>{copy.testSet}</small>}</span>
          {index === 0 && <small>{copy.datasetStatContext}</small>}
        </div>)}
      </div>

      <div className="fraud-disclaimer">
        <p>{copy.disclaimer}</p>
        <a href="https://github.com/felipegarcia123/FraudStreamML" target="_blank" rel="noopener noreferrer">{copy.sourceLink} <Arrow diagonal /><span className="sr-only"> {newTabLabel}</span></a>
      </div>
    </div>
  </section>;
}
