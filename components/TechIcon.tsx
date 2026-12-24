import type { ReactNode } from "react";
import { technologyIcons } from "@/data/technologies";

const aliases: Record<string, string> = {
  "Python 3.12": "Python",
  "scikit-learn": "Scikit-learn",
};

type SymbolKind = "code" | "data" | "chart" | "cloud" | "container" | "ai" | "workflow" | "api";

function symbolFor(name: string): SymbolKind {
  const value = name.toLowerCase();
  if (/power bi|dax|matplotlib|plotly|seaborn|yfinance|sci.?py/.test(value)) return "chart";
  if (/postgres|sqlite|redis|neon|bigquery|sql|database|pandas|numpy|pandera/.test(value)) return "data";
  if (/aws|gcp|google cloud|cloud run|vercel/.test(value)) return "cloud";
  if (/docker|ecr|container/.test(value)) return "container";
  if (/claude|anthropic|openai|gpt|huggingface|pinecone|xgboost|rag|langchain/.test(value)) return "ai";
  if (/actions|celery|pytest|ruff|^uv$|n8n/.test(value)) return "workflow";
  if (/api|fastapi|flask/.test(value)) return "api";
  return "code";
}

function SemanticMark({ kind }: { kind: SymbolKind }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const shapes: Record<SymbolKind, ReactNode> = {
    code: <><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" /></>,
    data: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
    chart: <><path d="M4 19V5M4 19h17M7 15l4-4 3 2 6-7"/><path d="M16 6h4v4"/></>,
    cloud: <><path d="M7.5 18h9.7a4.3 4.3 0 0 0 .3-8.6 6 6 0 0 0-11.6-1.2A5 5 0 0 0 7.5 18Z"/></>,
    container: <><path d="m12 3 8 4.4v9.2L12 21l-8-4.4V7.4L12 3Z"/><path d="m4.4 7.6 7.6 4.2 7.6-4.2M12 12v8.5"/></>,
    ai: <><path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16ZM5 3l.5 1.5L7 5l-1.5.5L5 7l-.5-1.5L3 5l1.5-.5L5 3Z"/></>,
    workflow: <><rect x="3" y="3" width="6" height="6" rx="1.2"/><rect x="15" y="15" width="6" height="6" rx="1.2"/><path d="M9 6h5a3 3 0 0 1 3 3v6M15 18H9a3 3 0 0 1-3-3v0"/></>,
    api: <><path d="M8 8 4 12l4 4M16 8l4 4-4 4M14 5l-4 14"/><circle cx="12" cy="12" r="10"/></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" {...common}>{shapes[kind]}</svg>;
}

export function TechIcon({ name }: { name: string }) {
  const official = technologyIcons[aliases[name] ?? name];
  return official ? <svg aria-hidden="true" viewBox="0 0 24 24" className="technology-icon"><path fill="currentColor" d={official.path}/></svg> : <span className="technology-icon"><SemanticMark kind={symbolFor(name)} /></span>;
}

export function TechItem({ name }: { name: string }) {
  return <span className="technology-item"><TechIcon name={name}/><span>{name}</span></span>;
}
