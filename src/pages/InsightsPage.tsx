import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import { insightsSection } from "@/config/site";
import { Container } from "@/components/common/Container";

export function InsightsPage() {
  const { title, subtitle, posts } = insightsSection;

  return (
    <div className="py-section md:py-section-lg">
      <Container>
        <header className="mx-auto mb-stack-xl max-w-content-md text-center md:mb-stack-2xl">
          <h1 className="font-headline text-4xl font-bold text-foreground md:text-5xl">{title}</h1>
          <p className="mt-stack text-muted-foreground md:text-lg">{subtitle}</p>
        </header>
        <ul className="grid list-none grid-cols-1 gap-stack-xl p-0 md:grid-cols-2 md:gap-stack-2xl lg:grid-cols-3" role="list">
          {posts.map((post) => (
            <li key={post.href}>
              <Link
                to={post.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <img
                    src={post.image.src}
                    alt={post.image.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    width={800}
                    height={520}
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-stack p-stack-lg md:p-stack-xl">
                  <span className="w-fit rounded-full border border-border bg-background px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {post.category}
                  </span>
                  <h2 className="font-headline text-xl font-bold leading-snug text-foreground">
                    {post.title}
                  </h2>
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-foreground">
                    Read
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
