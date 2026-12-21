import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CTASection, PageHero, SectionHeading } from "@/components/site/blocks";
import { ServiceCard } from "@/components/site/cards";
import { ProcessStrip } from "@/components/site/process";
import heroLiving from "@/assets/hero-living.jpg";
import { services } from "@/lib/site-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Interior Design Services — Studio Aurea" },
      {
        name: "description",
        content:
          "Residential and commercial interior design, space planning, turnkey execution, renovation, custom furniture, lighting and styling by Studio Aurea.",
      },
      { property: "og:title", content: "Comprehensive Interior Design Solutions — Studio Aurea" },
      {
        property: "og:description",
        content: "End-to-end interior design services tailored to your needs, style and budget.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Our Services"
        title={
          <>
            Comprehensive Interior
            <br />
            Design Solutions
          </>
        }
        text="From concept to completion, we offer end-to-end interior design services tailored to your needs, style and budget."
        image={heroLiving}
        imageAlt="Warm minimal living room with sectional sofa designed by Studio Aurea"
      />

      <section className="bg-background py-20 lg:py-24" aria-label="Services">
        <div className="container-studio grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} delay={(i % 4) * 80} />
          ))}
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-studio">
          <SectionHeading
            align="center"
            eyebrow="Our Approach"
            title="Our Design Process"
            rule={false}
            text="A seamless journey from idea to reality."
            className="[&_p]:mx-auto [&_p]:text-center"
          />
          <ProcessStrip className="mt-14" />
        </div>
      </section>

      <CTASection image={heroLiving} />
    </SiteLayout>
  );
}
