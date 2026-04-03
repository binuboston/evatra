import { processSection } from "@/config/site";
import { Section } from "@/components/layout/Section";

export function ProcessSection() {
  const { id, title, steps } = processSection;
  const headingId = `${id}-heading`;

  return (
    <Section id={id} spacing="default" className="bg-background" aria-labelledby={headingId}>
      <h2
        id={headingId}
        className="mb-stack-xl text-center font-headline text-3xl font-bold text-foreground md:mb-stack-2xl md:text-4xl lg:text-5xl"
      >
        {title}
      </h2>
      <ol
        className="mx-auto max-w-content-wide list-none space-y-stack p-0"
        aria-label={`${title}: ${steps.length} steps`}
      >
        {steps.map((s) => {
          const stepHeadingId = `process-step-${s.step}-title`;
          return (
            <li key={s.step}>
              <article
                className="rounded-3xl border border-border bg-muted/30 p-stack-lg md:p-stack-xl"
                aria-labelledby={stepHeadingId}
              >
                <div className="flex flex-col gap-stack-lg sm:flex-row sm:gap-stack-xl">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-base font-bold text-primary-foreground"
                    aria-hidden
                  >
                    {s.step}
                  </div>
                  <div className="min-w-0 flex-1 space-y-stack">
                    <h3
                      id={stepHeadingId}
                      className="font-headline text-xl font-bold text-foreground md:text-2xl"
                    >
                      {s.title}
                    </h3>
                    <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                      {s.description}
                    </p>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
