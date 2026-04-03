import { Link } from "react-router-dom";
import { ArrowUpRight, Phone } from "lucide-react";

import { finalCtaSection } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/Section";

export function FinalCtaSection() {
  const { id, title, body, primaryCta, secondaryCta, callBox } = finalCtaSection;
  const hasPhone = Boolean(callBox.phoneHref?.trim() && callBox.phoneLabel?.trim());

  return (
    <Section spacing="default" className="bg-background" aria-labelledby={`${id}-heading`}>
      <div
        id={id}
        className="relative overflow-hidden rounded-[1.75rem] bg-zinc-950 p-stack-lg text-white shadow-sm dark:bg-black md:rounded-3xl md:p-stack-xl lg:p-stack-2xl"
      >
        <div
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/[0.06] blur-3xl"
          aria-hidden
        />
        <div className="relative z-10 grid gap-stack-xl lg:grid-cols-2 lg:items-center lg:gap-stack-2xl">
          <div className="flex flex-col items-center gap-stack-lg text-center lg:items-start lg:text-left">
            <h2
              id={`${id}-heading`}
              className="font-headline text-3xl font-bold text-white md:text-4xl lg:text-5xl"
            >
              {title}
            </h2>
            <p className="max-w-content-md text-lg text-zinc-400">{body}</p>
            <div className="flex w-full flex-col justify-center gap-stack sm:w-auto sm:flex-row lg:justify-start">
              <Button variant="inverse" size="xl" asChild>
                <Link to={primaryCta.href}>
                  {primaryCta.label}
                  <ArrowUpRight className="h-4 w-4 text-black" aria-hidden />
                </Link>
              </Button>
              <Button variant="dark" size="xl" className="gap-2" asChild>
                <Link to={secondaryCta.href}>
                  {secondaryCta.label}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
              </Button>
            </div>
          </div>

          <aside
            className="rounded-3xl border border-white/15 bg-white/[0.06] p-stack-lg backdrop-blur-sm md:p-stack-xl"
            aria-labelledby={`${id}-call-heading`}
          >
            <h3
              id={`${id}-call-heading`}
              className="flex items-center gap-stack font-headline text-lg font-bold text-white md:text-xl"
            >
              <Phone className="h-5 w-5 shrink-0" aria-hidden />
              {callBox.title}
            </h3>
            <p className="mt-stack text-sm leading-relaxed text-zinc-400 md:text-base">
              {callBox.description}
            </p>
            {hasPhone ? (
              <a
                href={callBox.phoneHref}
                className="mt-stack-lg inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-4 text-center text-base font-semibold text-black transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 sm:w-auto"
              >
                {callBox.phoneLabel}
              </a>
            ) : (
              <Button variant="inverse" size="lg" className="mt-stack-lg w-full sm:w-auto" asChild>
                <Link to={callBox.fallbackCta.href}>
                  {callBox.fallbackCta.label}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
              </Button>
            )}
          </aside>
        </div>
      </div>
    </Section>
  );
}
