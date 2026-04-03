import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import type { InsightPost } from "@/config/site";
import { insightsSection, siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/Section";

function InsightCard({ post }: { post: InsightPost }) {
  return (
    <li>
      <Link
        to={post.href}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <div className="relative aspect-[16/11] overflow-hidden">
          <img
            src={post.image.src}
            alt={post.image.alt}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            width={600}
            height={400}
            loading="lazy"
          />
        </div>
        <div className="flex flex-1 flex-col gap-stack p-stack-lg md:p-stack-xl">
          <span className="w-fit rounded-full border border-border bg-background px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {post.category}
          </span>
          <h3 className="font-headline text-lg font-bold leading-snug text-foreground transition-colors group-hover:underline">
            {post.title}
          </h3>
          <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-foreground">
            Read
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </span>
        </div>
      </Link>
    </li>
  );
}

export function InsightsSection() {
  const { id, title, subtitle, viewAllLabel, posts } = insightsSection;
  const headingId = `${id}-heading`;

  return (
    <Section id={id} spacing="default" className="bg-background" aria-labelledby={headingId}>
      <div className="mb-stack-xl flex flex-col justify-between gap-stack-lg md:mb-stack-2xl md:flex-row md:items-end">
        <div className="max-w-content-md space-y-stack">
          <h2 id={headingId} className="font-headline text-3xl font-bold text-foreground md:text-4xl">
            {title}
          </h2>
          <p className="text-muted-foreground md:text-lg">{subtitle}</p>
        </div>
        <Button
          variant="outline"
          size="lg"
          className="w-fit shrink-0 gap-2 self-start md:self-auto"
          asChild
        >
          <Link to={siteConfig.links.insights}>
            {viewAllLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </Button>
      </div>
      <ul className="grid grid-cols-1 gap-stack-xl md:grid-cols-2 md:gap-stack-2xl lg:grid-cols-3" role="list">
        {posts.map((post) => (
          <InsightCard key={post.href} post={post} />
        ))}
      </ul>
    </Section>
  );
}
