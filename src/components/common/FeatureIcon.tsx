import type { LucideIcon } from "lucide-react";
import {
  Cpu,
  Gavel,
  GitBranch,
  LineChart,
  Lock,
  Receipt,
  Share2,
  Shield,
  Wallet,
  Zap,
} from "lucide-react";

const map = {
  Gavel,
  Zap,
  Share2,
  Cpu,
  Wallet,
  Shield,
  Lock,
  GitBranch,
  Receipt,
  LineChart,
} as const satisfies Record<string, LucideIcon>;

export type FeatureIconName = keyof typeof map;

export function FeatureIcon({
  name,
  className,
}: {
  name: FeatureIconName | string;
  className?: string;
}) {
  const Icon = map[name as FeatureIconName] ?? Shield;
  return <Icon className={className} aria-hidden />;
}
