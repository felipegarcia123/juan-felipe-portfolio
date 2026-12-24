"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/lib/i18n";

type Phase = "playing" | "paused" | "complete" | "reduced";
type NodePoint = { x: number; y: number };
const DURATION = 5600;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function pointOnCurve(a: NodePoint, b: NodePoint, t: number): NodePoint {
  const dx = b.x - a.x;
  const c1 = { x: a.x + dx * 0.48, y: a.y };
  const c2 = { x: b.x - dx * 0.48, y: b.y };
  const inverse = 1 - t;
  return {
    x: inverse ** 3 * a.x + 3 * inverse ** 2 * t * c1.x + 3 * inverse * t ** 2 * c2.x + t ** 3 * b.x,
    y: inverse ** 3 * a.y + 3 * inverse ** 2 * t * c1.y + 3 * inverse * t ** 2 * c2.y + t ** 3 * b.y,
  };
}

export function SignalField({ copy }: { copy: Dictionary["creative"]["hero"] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<HTMLElement>(null);
  const phaseRef = useRef<Phase>("playing");
  const [phase, setPhaseState] = useState<Phase>("playing");

  useEffect(() => {
    const canvasCandidate = canvasRef.current;
    const fieldCandidate = fieldRef.current;
    if (!canvasCandidate || !fieldCandidate) return;
    const canvas: HTMLCanvasElement = canvasCandidate;
    const field: HTMLElement = fieldCandidate;
    const contextCandidate = canvas.getContext("2d", { alpha: true });
    if (!contextCandidate) return;
    const context: CanvasRenderingContext2D = contextCandidate;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let elapsed = 0;
    let lastFrame = 0;
    let lastDraw = 0;
    let requestId = 0;
    let inView = true;
    const pointer = { x: 0, y: 0 };
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePhase = (value: Phase) => {
      phaseRef.current = value;
      setPhaseState(value);
    };

    function routePoints() {
      if (width < 680) {
        return [
          { x: width * .08, y: height * .22 }, { x: width * .36, y: height * .16 },
          { x: width * .70, y: height * .23 }, { x: width * .86, y: height * .68 },
          { x: width * .51, y: height * .81 }, { x: width * .11, y: height * .67 },
        ];
      }
      return [
        { x: width * .03, y: height * .62 }, { x: width * .21, y: height * .26 },
        { x: width * .41, y: height * .58 }, { x: width * .60, y: height * .22 },
        { x: width * .79, y: height * .53 }, { x: width * .98, y: height * .34 },
      ];
    }

    function draw(time: number) {
      const points = routePoints();
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);

      const glowX = width * .62 + pointer.x * 12;
      const glowY = height * .48 + pointer.y * 12;
      const atmosphere = context.createRadialGradient(glowX, glowY, 0, glowX, glowY, Math.max(width, height) * .72);
      atmosphere.addColorStop(0, "rgba(59,130,246,0.10)");
      atmosphere.addColorStop(.52, "rgba(59,130,246,0.025)");
      atmosphere.addColorStop(1, "rgba(0,0,0,0)");
      context.fillStyle = atmosphere;
      context.fillRect(0, 0, width, height);

      context.lineWidth = 1;
      context.strokeStyle = "rgba(161,161,170,0.055)";
      for (let x = 24; x < width; x += 56) {
        context.beginPath(); context.moveTo(x, 0); context.lineTo(x, height); context.stroke();
      }
      for (let y = 20; y < height; y += 56) {
        context.beginPath(); context.moveTo(0, y); context.lineTo(width, y); context.stroke();
      }

      for (let i = 0; i < 42; i += 1) {
        const x = ((i * 127 + 29) % 997) / 997 * width;
        const y = ((i * 293 + 17) % 991) / 991 * height;
        const depth = .16 + (i % 5) * .05;
        context.fillStyle = `rgba(161,161,170,${depth})`;
        context.fillRect(x, y, i % 7 === 0 ? 2 : 1, i % 7 === 0 ? 2 : 1);
      }

      const progress = phaseRef.current === "reduced" || phaseRef.current === "complete" ? 1 : clamp(time / 1850, 0, 1);
      for (let index = 0; index < points.length - 1; index += 1) {
        const a = points[index];
        const b = points[index + 1];
        const dx = b.x - a.x;
        const revealed = clamp(progress * (points.length - 1) - index, 0, 1);
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.bezierCurveTo(a.x + dx * .48, a.y, b.x - dx * .48, b.y, b.x, b.y);
        context.lineWidth = 1.2;
        context.strokeStyle = "rgba(161,161,170,0.18)";
        context.stroke();

        if (revealed > 0) {
          const length = Math.hypot(dx, b.y - a.y) * 1.25;
          context.save();
          context.setLineDash([length * 2]);
          context.lineDashOffset = length * (1 - revealed);
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.bezierCurveTo(a.x + dx * .48, a.y, b.x - dx * .48, b.y, b.x, b.y);
          context.lineWidth = 2.1;
          context.strokeStyle = "rgba(59,130,246,0.66)";
          context.shadowColor = "rgba(59,130,246,0.75)";
          context.shadowBlur = 14;
          context.stroke();
          context.restore();
        }
      }

      const flowProgress = phaseRef.current === "reduced" || phaseRef.current === "complete" ? 1 : clamp((time - 620) / 3950, 0, 1);
      for (let index = 0; index < 5; index += 1) {
        const p = phaseRef.current === "reduced" ? 1 : clamp(flowProgress * 1.25 - index * .18, 0, 1);
        if (p <= 0 || p >= 1) continue;
        const scaled = p * (points.length - 1);
        const segment = Math.min(points.length - 2, Math.floor(scaled));
        const location = pointOnCurve(points[segment], points[segment + 1], scaled - segment);
        const radius = index === 0 ? 3.2 : 2.1;
        context.beginPath();
        context.arc(location.x, location.y, radius * 4, 0, Math.PI * 2);
        context.fillStyle = "rgba(59,130,246,0.10)";
        context.fill();
        context.beginPath();
        context.arc(location.x, location.y, radius, 0, Math.PI * 2);
        context.fillStyle = index === 0 ? "#dbeafe" : "#60a5fa";
        context.shadowColor = "#3b82f6";
        context.shadowBlur = 18;
        context.fill();
        context.shadowBlur = 0;
      }

      points.forEach((point, index) => {
        const active = phaseRef.current === "reduced" || phaseRef.current === "complete" || time > index * 420 + 340;
        context.beginPath();
        context.arc(point.x, point.y, active ? 10 : 7, 0, Math.PI * 2);
        context.strokeStyle = active ? "rgba(96,165,250,0.72)" : "rgba(161,161,170,0.4)";
        context.lineWidth = 1;
        context.stroke();
        context.beginPath();
        context.arc(point.x, point.y, active ? 3.2 : 2.2, 0, Math.PI * 2);
        context.fillStyle = active ? "#60a5fa" : "#71717a";
        context.fill();
      });
    }

    function sync() {
      const shouldRun = inView && !document.hidden && !media.matches && phaseRef.current === "playing";
      if (shouldRun && !requestId) requestId = requestAnimationFrame(frame);
      if (!shouldRun && requestId) {
        cancelAnimationFrame(requestId);
        requestId = 0;
        lastFrame = 0;
      }
    }

    function frame(now: number) {
      if (lastFrame) elapsed += Math.min(48, now - lastFrame);
      lastFrame = now;
      if (now - lastDraw >= 30) {
        draw(elapsed);
        lastDraw = now;
      }
      if (elapsed >= DURATION) {
        elapsed = DURATION;
        draw(elapsed);
        requestId = 0;
        updatePhase("complete");
        return;
      }
      requestId = requestAnimationFrame(frame);
    }

    function resize() {
      const rect = field.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      draw(elapsed);
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(field);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }, { threshold: .08 });
    intersectionObserver.observe(field);
    const onVisibility = () => sync();
    const onPreference = (event: MediaQueryListEvent) => {
      elapsed = event.matches ? DURATION : 0;
      updatePhase(event.matches ? "reduced" : "playing");
      draw(elapsed);
      sync();
    };
    const onPointerMove = (event: PointerEvent) => {
      const rect = field.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width - .5) * 2;
      pointer.y = ((event.clientY - rect.top) / rect.height - .5) * 2;
      if (!requestId) draw(elapsed);
    };
    const onPointerLeave = () => { pointer.x = 0; pointer.y = 0; if (!requestId) draw(elapsed); };
    field.addEventListener("pointermove", onPointerMove, { passive: true });
    field.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    media.addEventListener("change", onPreference);
    if (media.matches) {
      elapsed = DURATION;
      updatePhase("reduced");
    }
    resize();
    sync();

    field.dataset.restartMotion = "false";
    (field as HTMLElement & { restartMotion?: () => void; syncMotion?: () => void }).syncMotion = sync;
    (field as HTMLElement & { restartMotion?: () => void; syncMotion?: () => void }).restartMotion = () => {
      elapsed = 0;
      lastFrame = 0;
      updatePhase(media.matches ? "reduced" : "playing");
      draw(elapsed);
      sync();
    };

    return () => {
      if (requestId) cancelAnimationFrame(requestId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      field.removeEventListener("pointermove", onPointerMove);
      field.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      media.removeEventListener("change", onPreference);
      delete (field as HTMLElement & { restartMotion?: () => void; syncMotion?: () => void }).restartMotion;
      delete (field as HTMLElement & { restartMotion?: () => void; syncMotion?: () => void }).syncMotion;
    };
  }, []);

  function toggleMotion() {
    if (phase === "reduced") return;
    const field = fieldRef.current as (HTMLElement & { restartMotion?: () => void; syncMotion?: () => void }) | null;
    if (phase === "playing") {
      phaseRef.current = "paused";
      phaseRef.current = "paused";
      setPhaseState("paused");
      field?.syncMotion?.();
      return;
    }
    if (phase === "complete") {
      field?.restartMotion?.();
      return;
    }
    phaseRef.current = "playing";
    phaseRef.current = "playing";
    setPhaseState("playing");
    field?.syncMotion?.();
  }

  const motionLabel = phase === "playing" ? copy.motion.pause : phase === "complete" ? copy.motion.replay : phase === "reduced" ? copy.motion.reduced : copy.motion.play;
  return <figure ref={fieldRef} id="system-map" className="signal-field" data-motion={phase} aria-describedby="signal-field-description">
    <canvas ref={canvasRef} className="signal-canvas" aria-hidden="true" />
    <svg className="signal-route-fallback" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path className="signal-route-desktop" d="M3 62 C 12 62 13 26 21 26 C 30 26 32 58 41 58 C 50 58 52 22 60 22 C 69 22 70 53 79 53 C 87 53 91 34 98 34" />
      <path className="signal-route-mobile" d="M8 22 C 18 22 22 16 36 16 C 49 16 52 24 69 24 C 82 24 84 68 69 68 C 54 68 49 81 35 81 C 20 81 15 68 8 68" />
    </svg>
    <ol className="signal-node-labels" aria-hidden="true">
      {copy.nodes.map((node, index) => <li key={node} className={`signal-node-label signal-node-label-${index + 1}`}><span>{node}</span><i /></li>)}
    </ol>
    <div className="signal-field-footer"><figcaption id="signal-field-description">{copy.visualDescription}</figcaption>
      <button className="motion-control" type="button" onClick={toggleMotion} disabled={phase === "reduced"} aria-pressed={phase === "playing"}>
        <span aria-hidden="true">{phase === "playing" ? "Ⅱ" : phase === "complete" ? "↻" : "▶"}</span>{motionLabel}
      </button>
    </div>
    <p className="sr-only">{copy.visualSummary}</p>
  </figure>;
}
