import { ArrowUpRight } from "lucide-react";

/** Lattice-style action affordance on primary controls */
export function CtaIcon({ className }: { className?: string }) {
  return <ArrowUpRight className={className} aria-hidden />;
}
