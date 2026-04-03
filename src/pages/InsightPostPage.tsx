import { Link, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import { insightsSection } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/Container";

function findPost(slug: string | undefined) {
  if (!slug) return undefined;
  return insightsSection.posts.find((p) => p.href === `/insights/${slug}`);
}

export function InsightPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = findPost(slug);

  if (!post) {
    return (
      <Container className="py-section text-center">
        <h1 className="font-headline text-2xl font-bold">Article not found</h1>
        <Button variant="default" className="mt-stack-lg gap-2" asChild>
          <Link to="/insights">
            Back to insights
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </Button>
      </Container>
    );
  }

  return (
    <article className="py-section md:py-section-lg">
      <Container className="max-w-content-md">
        <Button variant="ghost" className="-ml-2 mb-stack-lg rounded-full" asChild>
          <Link to="/insights">← All insights</Link>
        </Button>
        <span className="inline-block rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {post.category}
        </span>
        <h1 className="mt-stack-lg font-headline text-4xl font-bold text-foreground md:text-5xl">
          {post.title}
        </h1>
        <p className="mt-stack-lg text-lg text-muted-foreground">{post.excerpt}</p>
        <img
          src={post.image.src}
          alt={post.image.alt}
          className="mt-stack-xl w-full rounded-3xl border border-border object-cover shadow-sm"
          width={1200}
          height={675}
        />
        <div className="mt-stack-xl space-y-stack text-base leading-relaxed text-muted-foreground">
          <p>
            Full article content can be loaded from a CMS or MDX. This route is wired for scalable
            content — extend <code className="rounded-md bg-muted px-1.5 py-0.5 text-sm">InsightPostPage</code>{" "}
            with your data source.
          </p>
        </div>
      </Container>
    </article>
  );
}
