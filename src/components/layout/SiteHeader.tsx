import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, Moon, Sun } from "lucide-react";

import { siteConfig, mainNav } from "@/config/site";
import { useResolvedTheme } from "@/hooks/useResolvedTheme";
import { useUIStore } from "@/stores/useUIStore";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/Container";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

function NavLinks({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const location = useLocation();

  return (
    <nav
      className={cn("flex flex-col gap-6 md:flex-row md:items-center md:gap-10", className)}
      aria-label="Primary navigation"
    >
      {mainNav.map((item) => {
        const hash = item.href.includes("#") ? item.href.split("#")[1] : "";
        const active =
          (location.pathname === "/" && Boolean(hash) && location.hash === `#${hash}`) ||
          (item.label === "Insights" && location.pathname.startsWith("/insights")) ||
          (item.label === "Contact" &&
            location.pathname === "/" &&
            location.hash === "#contact");

        return (
          <Link
            key={item.href}
            to={item.href}
            onClick={onNavigate}
            className={cn(
              "border-b-2 pb-0.5 text-sm font-medium transition-colors",
              active
                ? "border-foreground text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function SiteHeader() {
  const setTheme = useUIStore((s) => s.setTheme);
  const mobileOpen = useUIStore((s) => s.mobileNavOpen);
  const setMobileNavOpen = useUIStore((s) => s.setMobileNavOpen);
  const resolved = useResolvedTheme();
  const resolvedDark = resolved === "dark";

  return (
    <header
      className="fixed top-0 z-50 w-full border-b border-border/60 bg-background/90 backdrop-blur-xl"
      role="banner"
    >
      <Container className="relative flex h-[var(--header-height)] items-center justify-between">
        <Link
          to="/"
          className="relative z-10 font-headline text-lg font-bold tracking-[var(--track-head)] text-foreground md:text-xl"
        >
          {siteConfig.name}
        </Link>

        <NavLinks className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:flex" />

        <div className="relative z-10 flex items-center gap-2 md:gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="rounded-full text-muted-foreground"
            aria-label="Toggle color theme"
            onClick={() => setTheme(resolvedDark ? "light" : "dark")}
          >
            {resolvedDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>

          <Button variant="default" size="lg" className="hidden sm:inline-flex" asChild>
            <Link to={siteConfig.links.bookDemo}>
              Book a Demo
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="default" size="sm" className="sm:hidden" asChild>
            <Link to={siteConfig.links.bookDemo}>
              Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileNavOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full md:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(100%,320px)] rounded-l-3xl border-l">
              <SheetHeader>
                <SheetTitle className="text-left font-headline">Menu</SheetTitle>
              </SheetHeader>
              <NavLinks className="mt-8" onNavigate={() => setMobileNavOpen(false)} />
              <div className="mt-8 flex flex-col gap-3">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setTheme(resolvedDark ? "light" : "dark")}
                >
                  {resolvedDark ? "Light mode" : "Dark mode"}
                </Button>
                <Button variant="default" className="w-full" asChild>
                  <Link to={siteConfig.links.bookDemo} onClick={() => setMobileNavOpen(false)}>
                    Book a Demo
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}
