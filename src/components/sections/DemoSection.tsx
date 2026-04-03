import { Link } from "react-router-dom";
import { Play } from "lucide-react";

import { demoSection } from "@/config/site";
import { CtaIcon } from "@/components/common/CtaIcon";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/Section";

export function DemoSection() {
  const { title, body, cta, image } = demoSection;

  return (
    <Section spacing="default" className="overflow-hidden bg-muted/30" aria-labelledby="demo-heading">
      <div className="grid grid-cols-1 items-center gap-stack-xl lg:grid-cols-2 lg:gap-stack-2xl">
        <div className="flex flex-col gap-stack-lg">
          <h2
            id="demo-heading"
            className="font-headline text-3xl font-bold text-foreground md:text-4xl lg:text-5xl"
          >
            {title}
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{body}</p>
          <div>
            <Button variant="default" size="xl" asChild>
              <Link to="#contact">
                {cta}
                <CtaIcon />
              </Link>
            </Button>
          </div>
        </div>
        <figure className="m-0">
          <div className="group relative aspect-video overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            <button
              type="button"
              className="relative block h-full w-full cursor-pointer border-0 bg-transparent p-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              aria-label="Play demo video preview (placeholder — replace with your e-invoice photo or video)"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                width={1280}
                height={720}
                loading="lazy"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/30">
                <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/50 bg-white/20 backdrop-blur-md">
                  <Play className="h-10 w-10 fill-white text-white" aria-hidden />
                </span>
              </span>
            </button>
          </div>
          <figcaption className="mt-stack text-sm text-muted-foreground">
            Photo or video of an e-invoice–related workflow — replace this media with your own asset.
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
