import { Link } from "react-router-dom";

import { heroContent } from "@/config/site";
import { CtaIcon } from "@/components/common/CtaIcon";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/Section";

export function HeroSection() {
  const {
    eyebrow,
    titleBefore,
    titleAccent,
    titleAfter,
    subhead,
    primaryCta,
    secondaryCta,
    image,
  } = heroContent;

  return (
    <Section
      spacing="hero"
      className="relative overflow-hidden bg-background"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto flex max-w-hero flex-col items-center gap-stack-lg text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {eyebrow}
        </p>
        <h1
          id="hero-heading"
          className="font-headline text-4xl font-bold leading-[1.08] text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {titleBefore}
          <span className="text-foreground">{titleAccent}</span>
          {titleAfter}
        </h1>
        <p className="max-w-content text-base leading-relaxed text-muted-foreground md:text-lg">
          {subhead}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-stack">
          <Button variant="default" size="lg" asChild>
            <Link to={primaryCta.href}>
              {primaryCta.label}
              <CtaIcon />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link to={secondaryCta.href}>
              {secondaryCta.label}
              <CtaIcon />
            </Link>
          </Button>
        </div>
      </div>

      <div className="mx-auto mt-stack-2xl max-w-content-wide">
        <div className="overflow-hidden rounded-[1.75rem] border border-border bg-muted/30 shadow-sm md:rounded-3xl">
          <img
            src={image.src}
            alt={image.alt}
            className="aspect-[16/10] w-full object-cover"
            width={1600}
            height={1000}
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>
    </Section>
  );
}
