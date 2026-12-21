import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/site/Reveal";
import { StudioIcon } from "@/components/site/StudioIcon";
import { processSteps, faqs } from "@/lib/site-data";
import { cn } from "@/lib/utils";

/** Horizontal numbered process strip (Home / Services pages). */
export function ProcessStrip({ className }: { className?: string }) {
  return (
    <ol className={cn("relative grid gap-10 sm:grid-cols-3 lg:grid-cols-6", className)}>
      <span
        className="pointer-events-none absolute top-22 right-0 left-0 hidden h-px bg-border lg:block"
        aria-hidden="true"
      />
      {processSteps.map((step, i) => (
        <Reveal as="li" key={step.no} delay={i * 80} className="relative text-center">
          <StudioIcon name={step.icon} className="mx-auto h-8 w-8 text-gold" />
          <span className="relative z-10 mx-auto mt-6 grid h-8 w-8 place-items-center rounded-full bg-gold text-[0.65rem] font-medium text-accent-foreground">
            {step.no}
          </span>
          <h3 className="mt-4 text-sm font-medium">{step.title}</h3>
          <p className="mx-auto mt-2 max-w-[13rem] text-xs leading-relaxed text-muted-foreground">
            {step.short}
          </p>
        </Reveal>
      ))}
    </ol>
  );
}

/** Vertical process timeline with imagery (Our Process page). */
export function ProcessTimeline() {
  return (
    <ol className="relative space-y-10">
      <span
        className="pointer-events-none absolute top-6 bottom-6 left-[1.4rem] hidden w-px bg-border md:block"
        aria-hidden="true"
      />
      {processSteps.map((step, i) => (
        <Reveal
          as="li"
          key={step.no}
          delay={i * 60}
          className="group relative grid items-center gap-6 border-b border-border/60 pb-10 last:border-0 md:grid-cols-[3rem_4rem_minmax(0,1fr)_20rem] md:gap-8"
        >
          <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full bg-gold font-display text-base text-accent-foreground">
            {step.no}
          </span>
          <span className="hidden h-16 w-16 place-items-center rounded-full bg-gold-soft/60 md:grid">
            <StudioIcon name={step.icon} className="h-7 w-7 text-gold" />
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-2xl">{step.title}</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              {step.text}
            </p>
          </div>
          <div className="zoom-frame aspect-16/9 w-full border border-border/70">
            <img
              src={step.image}
              alt={`${step.title} stage of the Studio Aurea design process`}
              loading="lazy"
              width={1200}
              height={675}
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

/** Accessible FAQ accordion with animated open/close. */
export function FaqAccordion({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {items.map((item, i) => (
        <AccordionItem key={item.q} value={`faq-${i}`} className="border-b border-border/70">
          <AccordionTrigger className="py-5 text-left font-display text-lg hover:text-gold hover:no-underline">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
            {item.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
