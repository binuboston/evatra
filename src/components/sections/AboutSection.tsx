import { aboutContent } from "@/config/site";
import { Section } from "@/components/layout/Section";

export function AboutSection() {
  const { title, body, image } = aboutContent;

  return (
    <Section
      id="about"
      spacing="default"
      className="bg-muted/30"
      aria-labelledby="about-heading"
    >
      <div className="grid grid-cols-1 items-center gap-stack-xl lg:grid-cols-2 lg:gap-stack-2xl">
        <div className="order-2 flex flex-col gap-stack-lg lg:order-1">
          <h2
            id="about-heading"
            className="font-headline text-3xl font-bold text-foreground md:text-4xl lg:text-5xl"
          >
            {title}
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{body}</p>
        </div>
        <div className="order-1 lg:order-2">
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            <img
              src={image.src}
              alt={image.alt}
              className="aspect-[4/3] w-full object-cover lg:min-h-[min(24rem,50vh)] lg:aspect-auto"
              width={800}
              height={600}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
