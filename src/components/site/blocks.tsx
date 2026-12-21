import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { StudioIcon } from "@/components/site/StudioIcon";
import { cn } from "@/lib/utils";

/* ---------------- Section heading ---------------- */

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  rule = true,
  className,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: string;
  align?: "left" | "center";
  rule?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <Reveal className={cn(align === "center" && "text-center", className)}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="mt-4 font-display text-3xl leading-[1.15] text-balance sm:text-4xl lg:text-[2.7rem]">
        {title}
      </h2>
      {rule ? (
        <span className={cn("gold-rule mt-6", align === "center" && "mx-auto")} aria-hidden="true" />
      ) : null}
      {text ? (
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground data-[center]:mx-auto">
          {text}
        </p>
      ) : null}
      {children}
    </Reveal>
  );
}

/* ---------------- Page hero ---------------- */

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  imageAlt,
  breadcrumbs,
  action = true,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: string;
  image: string;
  imageAlt: string;
  breadcrumbs?: { label: string; to?: string }[];
  action?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="absolute inset-0">
        <img
          src={image}
          alt={imageAlt}
          width={1600}
          height={900}
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-linear-to-r from-cream via-cream/92 to-cream/10"
          aria-hidden="true"
        />
      </div>

      <div className="container-studio relative py-16 sm:py-20 lg:py-28">
        <div className="max-w-xl animate-fade-up">
          {breadcrumbs ? <Breadcrumbs items={breadcrumbs} className="mb-6" /> : null}
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1 className="mt-4 font-display text-[2.35rem] leading-[1.1] text-balance sm:text-5xl lg:text-[3.4rem]">
            {title}
          </h1>
          <span className="gold-rule mt-7" aria-hidden="true" />
          {text ? (
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
              {text}
            </p>
          ) : null}
          {children}
          {action ? (
            <Button asChild size="lg" className="mt-8">
              <Link to="/contact">
                Book a Consultation
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Breadcrumbs ---------------- */

export function Breadcrumbs({
  items,
  className,
}: {
  items: { label: string; to?: string }[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {item.to ? (
              <Link to={item.to} className="transition-colors hover:text-gold">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-foreground">
                {item.label}
              </span>
            )}
            {i < items.length - 1 ? (
              <ChevronRight className="h-3 w-3 text-muted-foreground/60" aria-hidden="true" />
            ) : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ---------------- Pagination ---------------- */

export function Pagination({
  page,
  total,
  onChange,
}: {
  page: number;
  total: number;
  onChange: (page: number) => void;
}) {
  if (total <= 1) return null;
  const pages = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        aria-label="Previous page"
        className="grid h-9 w-9 place-items-center rounded-sm border border-border transition-colors hover:border-gold disabled:opacity-40"
      >
        <ChevronRight className="h-4 w-4 rotate-180" aria-hidden="true" />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onChange(p)}
          aria-current={p === page ? "page" : undefined}
          className={cn(
            "h-9 w-9 rounded-sm border text-sm transition-all duration-300",
            p === page
              ? "border-gold bg-gold text-accent-foreground"
              : "border-border hover:border-gold",
          )}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        onClick={() => onChange(Math.min(total, page + 1))}
        disabled={page === total}
        aria-label="Next page"
        className="grid h-9 w-9 place-items-center rounded-sm border border-border transition-colors hover:border-gold disabled:opacity-40"
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  );
}

/* ---------------- CTA section ---------------- */

const ctaPillars = [
  { icon: "users", title: "Personalised Approach", text: "Tailored designs that match your lifestyle." },
  { icon: "file", title: "Transparent Process", text: "Clear communication at every step." },
  { icon: "check", title: "Timely Delivery", text: "On-time completion without compromise." },
];

export function CTASection({
  eyebrow = "Ready to get started?",
  title = "Let's Create Something Extraordinary Together",
  text,
  image,
  pillars = true,
}: {
  eyebrow?: string;
  title?: string;
  text?: string;
  image: string;
  pillars?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={1600}
        height={700}
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/85 to-ink/45" aria-hidden="true" />

      <div className="container-studio relative grid items-center gap-10 py-16 lg:grid-cols-[1fr_auto] lg:py-20">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-4 max-w-md font-display text-3xl leading-[1.15] text-balance sm:text-4xl">
            {title}
          </h2>
          {text ? (
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-foreground/70">{text}</p>
          ) : null}
          <Button asChild variant="gold" size="lg" className="mt-8">
            <Link to="/contact">
              Book a Consultation
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </Reveal>

        {pillars ? (
          <ul className="grid gap-8 sm:grid-cols-3 lg:max-w-2xl">
            {ctaPillars.map((pillar, i) => (
              <Reveal as="li" key={pillar.title} delay={i * 90} className="sm:px-2">
                <StudioIcon name={pillar.icon} className="h-7 w-7 text-gold" />
                <h3 className="mt-4 text-sm font-medium">{pillar.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-foreground/65">{pillar.text}</p>
              </Reveal>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
