import type { Dictionary, Locale } from "@/lib/i18n";

type FraudCopy = Dictionary["creative"]["fraud"];

const copy = {
  en: {
    title: "FraudStream ML",
    status: "End-to-end ML system",
    source: "PAYSim · synthetic",
    data: "Input data",
    dataDescription: "6.36M transactions · 8,213 frauds",
    model: "Time-aware evaluation",
    modelDescription: "HistGradientBoosting · held-out test",
    serving: "API + batch",
    servingDescription: "FastAPI online · idempotent batch",
    operations: "Prediction store + drift monitoring",
    metrics: ["Transactions", "Average precision", "Precision", "Recall"],
    test: "HELD-OUT TEST",
    note: "Metrics are from a synthetic PaySim dataset and do not represent outcomes at a financial institution.",
  },
  es: {
    title: "FraudStream ML",
    status: "Sistema de ML integral",
    source: "PAYSim · sintético",
    data: "Datos de entrada",
    dataDescription: "6,36 M transacciones · 8.213 fraudes",
    model: "Evaluación temporal",
    modelDescription: "HistGradientBoosting · prueba reservada",
    serving: "API + batch",
    servingDescription: "FastAPI online · batch idempotente",
    operations: "Almacén de predicciones + monitoreo de drift",
    metrics: ["Transacciones", "Average precision", "Precision", "Recall"],
    test: "PRUEBA RESERVADA",
    note: "Las métricas corresponden a datos sintéticos de PaySim y no representan resultados de una entidad financiera.",
  },
} as const;

const metrics = ["6.36M", "0.3560", "74.07%", "23.96%"];

export function FraudStreamArchitecture({ locale, copy: fraud }: { locale: Locale; copy: FraudCopy }) {
  const text = copy[locale];
  const localizedMetrics = locale === "es" ? ["6,36 M", "0,3560", "74,07%", "23,96%"] : metrics;
  return <figure className="hero-architecture" aria-labelledby="hero-architecture-title">
    <figcaption className="hero-architecture-head">
      <div>
        <span className="hero-architecture-kicker">{text.source}</span>
        <h2 id="hero-architecture-title">{text.title}</h2>
      </div>
      <span className="hero-architecture-status"><i aria-hidden="true" />{text.status}</span>
    </figcaption>

    <ol className="hero-data-flow" aria-label={fraud.pipelineLabel}>
      <li className="hero-flow-node hero-flow-source">
        <span className="hero-flow-index">01 · DATA</span>
        <h3>{text.data}</h3>
        <p>{text.dataDescription}</p>
      </li>
      <li className="hero-flow-node hero-flow-model">
        <span className="hero-flow-index">02 · MODEL</span>
        <h3>{text.model}</h3>
        <p>{text.modelDescription}</p>
      </li>
      <li className="hero-flow-node">
        <span className="hero-flow-index">03 · SERVE</span>
        <h3>{text.serving}</h3>
        <p>{text.servingDescription}</p>
      </li>
      <li className="hero-flow-node hero-flow-monitor">
        <span className="hero-flow-index">04 · OPERATE</span>
        <h3>PostgreSQL</h3>
        <p>{text.operations}</p>
      </li>
    </ol>

    <div className="hero-metrics" aria-label={fraud.metricsLabel}>
      {localizedMetrics.map((value, index) => <div className="hero-metric" key={text.metrics[index]}>
        <strong>{value}</strong>
        <span>{text.metrics[index]}</span>
        {index > 0 && <small>{text.test}</small>}
      </div>)}
    </div>
    <p className="hero-metrics-note">{text.note}</p>
  </figure>;
}
