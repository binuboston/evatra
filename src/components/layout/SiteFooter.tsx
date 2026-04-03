import { Link } from "react-router-dom";

import {
  footerColumns,
  footerLegal,
  footerTagline,
  siteConfig,
} from "@/config/site";
import { Container } from "@/components/common/Container";

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-border bg-muted/20 py-section-sm md:py-section" role="contentinfo">
      <Container className="grid grid-cols-1 gap-stack-xl md:grid-cols-4 md:gap-stack-lg">
        <div className="flex flex-col gap-stack">
          <span className="font-headline text-lg font-bold text-foreground">
            {siteConfig.name}
          </span>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{footerTagline}</p>
        </div>
        {footerColumns.map((col) => (
          <div key={col.title}>
            <h4 className="mb-stack text-xs font-semibold uppercase tracking-[0.15em] text-foreground">
              {col.title}
            </h4>
            <ul className="flex flex-col gap-stack-sm">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="mt-stack-xl border-t border-border pt-stack-lg">
        <p className="text-center text-xs text-muted-foreground">{footerLegal}</p>
      </Container>
    </footer>
  );
}
