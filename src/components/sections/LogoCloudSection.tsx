import { logoCloudSection } from "@/config/site";
import { Section } from "@/components/layout/Section";

export function LogoCloudSection() {
  const { id, title, names } = logoCloudSection;

  return (
    <Section
      id={id}
      spacing="sm"
      className="border-y border-border bg-muted/40"
      aria-labelledby={`${id}-heading`}
    >
      <h2
        id={`${id}-heading`}
        className="mb-stack-xl text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground"
      >
        {title}
      </h2>
      <ul
        className="flex flex-wrap items-center justify-center gap-x-stack-xl gap-y-stack"
        role="list"
      >
        {names.map((name) => (
          <li key={name}>
            <span className="text-sm font-semibold text-muted-foreground opacity-75 transition-opacity hover:opacity-100 md:text-base">
              {name}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
