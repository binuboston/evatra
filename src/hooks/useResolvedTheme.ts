import { useEffect, useState } from "react";

import { useUIStore, type Theme } from "@/stores/useUIStore";

function compute(theme: Theme): "light" | "dark" {
  if (theme === "system") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return theme;
}

/** Resolved light/dark after mount — avoids SSR/hydration mismatch in SPA. */
export function useResolvedTheme() {
  const theme = useUIStore((s) => s.theme);
  const [resolved, setResolved] = useState<"light" | "dark">("light");

  useEffect(() => {
    setResolved(compute(theme));
    if (theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => setResolved(mq.matches ? "dark" : "light");
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [theme]);

  return resolved;
}
