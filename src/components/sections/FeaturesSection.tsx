import { Check } from "lucide-react";

import { featuresSection } from "@/config/site";
import { Section } from "@/components/layout/Section";

export function FeaturesSection() {
  const { id, title, subtitle, bullets } = featuresSection;
  const headingId = `${id}-heading`;

  return (
    <Section id={id} spacing="default" className="bg-background" aria-labelledby={headingId}>
      <div className="mx-auto mb-stack-xl max-w-content-md text-center md:mb-stack-2xl">
        <h2 id={headingId} className="mb-stack font-headline text-3xl font-bold text-foreground md:text-4xl">
          {title}
        </h2>
        <p className="text-muted-foreground md:text-lg">{subtitle}</p>
      </div>
      <div
        className="w-full rounded-3xl border border-border bg-muted/40 p-stack-xl shadow-sm md:p-stack-2xl"
        role="region"
        aria-label={title}
      >
        <ul className="grid list-none grid-cols-1 gap-stack-lg p-0 sm:grid-cols-2 sm:gap-x-stack-2xl sm:gap-y-stack">
          {bullets.map((text) => (
            <li key={text} className="flex gap-stack">
              <span
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
                aria-hidden
              >
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              <span className="text-base leading-relaxed text-foreground md:text-[17px]">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
