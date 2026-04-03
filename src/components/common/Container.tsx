import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type ContainerProps = HTMLAttributes<HTMLDivElement>;

/** Horizontally centered rail: max width + fluid gutters from design tokens */
export function Container({ className, ...props }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-layout px-gutter", className)} {...props} />
  );
}
