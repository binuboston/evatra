import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Smooth-scroll to hash targets after navigation (SPA-friendly).
 */
export function useHashScroll() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    if (!id) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = document.getElementById(id);
    if (!el) return;

    const t = window.setTimeout(() => {
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    }, 0);

    return () => window.clearTimeout(t);
  }, [location.pathname, location.hash]);
}
