import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/lib/utils";
import { Container } from "@/components/common/Container";

const spacingClass = {
  default: "py-section",
  lg: "py-section-lg",
  sm: "py-section-sm",
  hero:
    "pb-section-sm pt-[calc(var(--header-height)+var(--section-hero-extra))]",
  none: "",
} as const;

export type SectionSpacing = keyof typeof spacingClass;

export type SectionProps = Omit<ComponentPropsWithoutRef<"section">, "children"> & {
  as?: ElementType;
  spacing?: SectionSpacing;
  bleed?: boolean;
  children: React.ReactNode;
};

export function Section({
  as: Comp = "section",
  spacing = "default",
  bleed = false,
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <Comp className={cn(spacingClass[spacing], className)} {...rest}>
      {bleed ? children : <Container>{children}</Container>}
    </Comp>
  );
}
