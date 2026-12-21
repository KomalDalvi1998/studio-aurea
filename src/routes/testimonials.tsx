import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CTASection, PageHero, SectionHeading } from "@/components/site/blocks";
import { TestimonialCard } from "@/components/site/cards";
import { Counter, Reveal } from "@/components/site/Reveal";
import { StudioIcon } from "@/components/site/StudioIcon";
import aboutHero from "@/assets/about-hero.jpg";
import heroLiving from "@/assets/hero-living.jpg";
import { stats, testimonials } from "@/lib/site-data";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Client Testimonials — Studio Aurea Interior Design" },
      {
        name: "description",
        content:
          "Read what homeowners and business owners say about working with Studio Aurea on their interior design projects.",
      },
      { property: "og:title", content: "Trusted By Happy Clients — Studio Aurea" },
      {
        property: "og:description",
        content: "Reviews from clients across Bangalore, Mumbai, Pune, Chennai, Delhi and Goa.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Testimonials,
});

function Testimonials() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="What Our Clients Say"
        title={
          <>
            Trusted By
            <br />
            Happy Clients
          </>
        }
        text="Every project ends with a handover — and, more often than not, a friendship. Here's what our clients have to say."
        image={aboutHero}
        imageAlt="Curved armchair beside an olive tree in a warm neutral interior"
      />

      <section className="bg-background py-20 lg:py-24">
        <div className="container-studio">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.name} {...t} delay={(i % 3) * 80} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-studio">
          <SectionHeading
            align="center"
            eyebrow="By The Numbers"
            title="A Decade Of Designing Homes"
          />
          <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border/70">
            {stats.map((stat, i) => (
              <Reveal as="li" key={stat.label} delay={i * 80} className="text-center lg:px-6">
                <StudioIcon name={stat.icon} className="mx-auto h-8 w-8 text-gold" />
                <span className="mt-5 block font-display text-4xl text-gold">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </span>
                <span className="mt-2 block text-xs text-muted-foreground">{stat.label}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CTASection image={heroLiving} />
    </SiteLayout>
  );
}
