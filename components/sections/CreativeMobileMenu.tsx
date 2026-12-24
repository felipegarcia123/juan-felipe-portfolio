"use client";

import { useRef, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";

export function CreativeMobileMenu({ label, children }: { label: string; children: ReactNode }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  function closeOnInternalNavigation(event: MouseEvent<HTMLDetailsElement>) {
    const target = event.target;
    if (target instanceof Element && target.closest("a")) detailsRef.current?.removeAttribute("open");
  }

  function closeOnEscape(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key !== "Escape" || !detailsRef.current?.open) return;
    detailsRef.current.open = false;
    detailsRef.current.querySelector("summary")?.focus();
  }

  return <details ref={detailsRef} className="creative-mobile-menu" onClick={closeOnInternalNavigation} onKeyDown={closeOnEscape}>
    <summary aria-label={label}><span>{label}</span><i aria-hidden="true" /></summary>
    {children}
  </details>;
}
