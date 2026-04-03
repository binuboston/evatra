import { Outlet, ScrollRestoration } from "react-router-dom";

import { useHashScroll } from "@/hooks/useHashScroll";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

export function MainLayout() {
  useHashScroll();

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <ScrollRestoration />
      <a
        href="#main-content"
        className="fixed left-gutter top-4 z-[100] -translate-y-[200%] rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-md transition-transform focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" className="flex-1 pt-[var(--header-height)]" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
