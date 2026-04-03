import { impactSection } from "@/config/site";
import { Section } from "@/components/layout/Section";

export function ImpactSection() {
  const { id, title, lead, highlights } = impactSection;
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      spacing="default"
      className="border-y border-border bg-muted/30"
      aria-labelledby={headingId}
    >
      <div className="mx-auto mb-stack-xl max-w-content-md text-center md:mb-stack-2xl">
        <h2 id={headingId} className="font-headline text-3xl font-bold text-foreground md:text-4xl">
          {title}
        </h2>
        <p className="mt-stack text-muted-foreground md:text-lg">{lead}</p>
      </div>
      <ul
        className="grid w-full list-none grid-cols-1 gap-stack-lg p-0 md:grid-cols-3 md:gap-stack-xl"
        role="list"
      >
        {highlights.map((item) => (
          <li key={item.title}>
            <div className="flex h-full flex-col gap-stack rounded-3xl border border-border bg-card p-stack-lg shadow-sm md:p-stack-xl">
              <h3 className="font-headline text-lg font-bold text-foreground md:text-xl">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
