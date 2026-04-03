import { erpBridgeContent } from "@/config/site";
import { Section } from "@/components/layout/Section";

export function ErpBridgeSection() {
  const { heading, body, closing } = erpBridgeContent;

  return (
    <Section
      spacing="lg"
      className="relative overflow-hidden bg-zinc-950 text-white dark:bg-black"
      aria-labelledby="erp-bridge-heading"
    >
      <div
        className="pointer-events-none absolute -right-20 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-white/[0.04] blur-3xl"
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-content-wide space-y-stack-lg">
        <h2
          id="erp-bridge-heading"
          className="font-headline text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl"
        >
          {heading}
        </h2>
        <p className="text-lg leading-relaxed text-zinc-400 md:text-xl">{body}</p>
        <p className="text-xl font-semibold leading-relaxed text-white md:text-2xl">{closing}</p>
      </div>
    </Section>
  );
}
