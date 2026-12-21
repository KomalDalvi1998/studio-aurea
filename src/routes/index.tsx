import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SectionHeading, CTASection } from "@/components/site/blocks";
import { ProcessStrip } from "@/components/site/process";
import { FeatureTile, ProjectCard, ServiceCard, TestimonialCard } from "@/components/site/cards";
import { Reveal } from "@/components/site/Reveal";
import { StudioIcon } from "@/components/site/StudioIcon";
import heroLiving from "@/assets/hero-living.jpg";
import processBg from "@/assets/project-3.jpg";
import { highlights, projects, services, testimonials } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Studio Aurea — Interior Design Studio in Bangalore" },
      {
        name: "description",
        content:
          "Studio Aurea blends functionality, aesthetics and craftsmanship to create interiors that inspire everyday living. Residential and commercial interior design across India.",
      },
      { property: "og:title", content: "Studio Aurea — Spaces That Reflect You" },
      {
        property: "og:description",
        content:
          "Bespoke residential and commercial interior design, from concept to completion.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "preload", as: "image", href: heroLiving, fetchPriority: "high" }],
  }),
  component: Home,
});

function Home() {
  const [slide, setSlide] = useState(0);
  const featured = projects.slice(0, 6);
  const visible = featured.slice(slide, slide + 3);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative isolate">
        <img
          src={heroLiving}
          alt="Warm minimal living room with linen sectional sofa and backlit oak shelving designed by Studio Aurea"
          width={1920}
          height={1088}
          className="h-[62vh] min-h-[26rem] w-full object-cover lg:h-[78vh]"
        />
        <div
          className="absolute inset-0 bg-linear-to-r from-ink/85 via-ink/55 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute inset-0 flex items-center">
          <div className="container-studio">
            <div className="max-w-xl animate-fade-up text-ink-foreground">
              <p className="eyebrow">We Design</p>
              <h1 className="mt-5 font-display text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.2rem]">
                Spaces That
                <br />
                Reflect You
              </h1>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-ink-foreground/80 sm:text-[0.95rem]">
                At Studio Aurea, we blend functionality, aesthetics and craftsmanship to create
                interiors that inspire everyday living.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button asChild variant="gold" size="lg">
                  <Link to="/portfolio">
                    View Our Work
                    <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm text-ink-foreground link-underline"
                >
                  Book a Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-cream py-14 lg:py-16" aria-label="Why choose Studio Aurea">
        <div className="container-studio grid gap-10 divide-border/70 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
          {highlights.map((item, i) => (
            <FeatureTile key={item.title} {...item} delay={i * 80} className="lg:px-6" />
          ))}
        </div>
      </section>

      {/* Portfolio carousel */}
      <section className="bg-background py-20 lg:py-24">
        <div className="container-studio grid gap-12 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Our Portfolio"
              title={
                <>
                  Crafting Beautiful
                  <br />
                  Spaces, Inside Out
                </>
              }
              text="Explore a selection of our finest residential and commercial projects."
            >
              <Button asChild className="mt-8">
                <Link to="/portfolio">
                  Explore All Projects
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
            </SectionHeading>
          </div>

          <div>
            <div className="mb-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSlide((s) => Math.max(0, s - 1))}
                disabled={slide === 0}
                aria-label="Previous projects"
                className="grid h-9 w-9 place-items-center rounded-sm border border-border transition-colors hover:border-gold disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setSlide((s) => Math.min(featured.length - 3, s + 1))}
                disabled={slide >= featured.length - 3}
                aria-label="Next projects"
                className="grid h-9 w-9 place-items-center rounded-sm border border-border transition-colors hover:border-gold disabled:opacity-40"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((project, i) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  delay={i * 80}
                  showCategory={false}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-cream py-20 lg:py-24">
        <div className="container-studio grid gap-12 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-14">
          <SectionHeading
            eyebrow="Our Services"
            title={
              <>
                Comprehensive Interior
                <br />
                Design Solutions
              </>
            }
          />
          <ul className="grid gap-8 divide-border/70 sm:grid-cols-2 lg:grid-cols-5 lg:divide-x">
            {services.slice(0, 5).map((service, i) => (
              <li key={service.slug} className="lg:px-4">
                <FeatureTile
                  icon={service.icon}
                  title={service.title}
                  text={service.short}
                  delay={i * 70}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="relative overflow-hidden bg-background py-20 lg:py-24">
        <img
          src={processBg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={1200}
          height={912}
          className="absolute top-0 right-0 hidden h-full w-1/2 object-cover opacity-45 lg:block"
        />
        <div
          className="absolute inset-0 hidden bg-linear-to-r from-background via-background/95 to-background/40 lg:block"
          aria-hidden="true"
        />
        <div className="container-studio relative">
          <SectionHeading
            eyebrow="Our Process"
            title={
              <>
                A Seamless Journey
                <br />
                To Your Dream Space
              </>
            }
          />
          <ProcessStrip className="mt-14" />
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-cream py-20 lg:py-24">
        <div className="container-studio grid gap-12 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-14">
          <SectionHeading
            eyebrow="What Our Clients Say"
            title={
              <>
                Trusted By
                <br />
                Happy Clients
              </>
            }
          >
            <Button asChild variant="outline" className="mt-8">
              <Link to="/testimonials">
                Read All Reviews
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
          </SectionHeading>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 3).map((t, i) => (
              <TestimonialCard key={t.name} {...t} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured service cards */}
      <section className="bg-background py-20 lg:py-24">
        <div className="container-studio">
          <SectionHeading
            align="center"
            eyebrow="Signature Services"
            title="Designed End To End"
            text="Every service is delivered by the same in-house team, so nothing gets lost between design and execution."
            className="[&_p]:mx-auto"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((service, i) => (
              <ServiceCard key={service.slug} service={service} delay={i * 80} />
            ))}
          </div>
          <Reveal className="mt-12 flex items-center justify-center gap-2 text-sm">
            <StudioIcon name="armchair" className="h-5 w-5 text-gold" />
            <Link to="/services" className="link-underline">
              See all eight services
            </Link>
          </Reveal>
        </div>
      </section>

      <CTASection image={heroLiving} pillars={false} />
    </SiteLayout>
  );
}
