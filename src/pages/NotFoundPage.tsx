import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/Container";

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center py-section">
      <Container className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">404</p>
        <h1 className="mt-stack font-headline text-4xl font-bold">Page not found</h1>
        <p className="mt-stack text-muted-foreground">
          The page you are looking for does not exist or has moved.
        </p>
        <Button variant="default" size="lg" className="mt-stack-xl gap-2" asChild>
          <Link to="/">
            Back home
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </Button>
      </Container>
    </div>
  );
}
