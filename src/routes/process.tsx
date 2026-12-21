import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CTASection, PageHero, SectionHeading } from "@/components/site/blocks";
import { ProcessTimeline, FaqAccordion } from "@/components/site/process";
import { Reveal } from "@/components/site/Reveal";
import { StudioIcon } from "@/components/site/StudioIcon";
import aboutHero from "@/assets/about-hero.jpg";
import heroLiving from "@/assets/hero-living.jpg";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Our Design Process — Studio Aurea" },
      {
        name: "description",
        content:
          "Six clear stages from first conversation to final styling. See how Studio Aurea delivers interiors beautifully and effortlessly.",
      },
      { property: "og:title", content: "Thoughtful Design. Seamless Experience." },
      {
        property: "og:description",
        content: "A clear, collaborative six-stage interior design process.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Process,
});

function Process() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Our Process"
        title={
          <>
            Thoughtful Design.
            <br />
            Seamless Experience.
          </>
        }
        text="A well-designed space begins with a well-planned process. We follow a clear, collaborative approach to bring your vision to life — beautifully and effortlessly."
        image={heroLiving}
        imageAlt="Curved sofa and round table in a warm neutral living room by Studio Aurea"
      />

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-studio">
          <SectionHeading
            align="center"
            eyebrow="Step By Step"
            title="Our Design Process"
            rule={false}
            text="From concept to completion, we're with you at every step to ensure a smooth and enjoyable experience."
            className="[&_p]:mx-auto [&_p]:text-center"
          />
          <div className="mt-16">
            <ProcessTimeline />
          </div>

          <Reveal className="mt-14">
            <div className="flex flex-col items-start gap-6 border border-border/70 bg-sand/45 p-8 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-5">
                <StudioIcon name="lamp" className="hidden h-11 w-11 text-gold sm:block" />
                <div>
                  <p className="text-sm text-muted-foreground">
                    Great design is a journey we take together.
                  </p>
                  <p className="mt-2 font-display text-2xl">
                    Let's create something extraordinary.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-20 lg:py-24">
        <div className="container-studio grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal className="zoom-frame aspect-4/3 border border-border/70">
            <img
              src={aboutHero}
              alt="Cream plaster archway and curved armchair in a Studio Aurea interior"
              loading="lazy"
              width={1600}
              height={1104}
              className="h-full w-full object-cover"
            />
          </Reveal>
          <div>
            <SectionHeading eyebrow="Good To Know" title="Frequently Asked Questions" />
            <div className="mt-8">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      <CTASection image={heroLiving} />
    </SiteLayout>
  );
}
