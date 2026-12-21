import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CTASection, PageHero, SectionHeading } from "@/components/site/blocks";
import { FeatureTile, TeamCard } from "@/components/site/cards";
import { Counter, Reveal } from "@/components/site/Reveal";
import { StudioIcon } from "@/components/site/StudioIcon";
import aboutHero from "@/assets/about-hero.jpg";
import heroLiving from "@/assets/hero-living.jpg";
import { awards, stats, team, values } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Studio Aurea — Interior Design Team & Story" },
      {
        name: "description",
        content:
          "Meet the designers behind Studio Aurea. Ten years, 250+ projects and a belief that great design goes beyond aesthetics.",
      },
      { property: "og:title", content: "About Studio Aurea — Designing Interiors That Inspire" },
      {
        property: "og:description",
        content: "Our story, values, team and awards — the people behind Studio Aurea.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Designing Beautiful
            <br />
            Interiors That Inspire
          </>
        }
        text="At Studio Aurea, we believe that great design goes beyond aesthetics. It's about creating meaningful spaces that enhance the way you live and work."
        image={aboutHero}
        imageAlt="Cream plaster archway with a curved boucle armchair and olive tree in a Studio Aurea interior"
      />

      {/* Story + stats */}
      <section className="bg-cream py-20 lg:py-24">
        <div className="container-studio grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_16rem] lg:gap-12">
          <Reveal className="zoom-frame aspect-4/3 border border-border/70">
            <img
              src={heroLiving}
              alt="Living room designed by Studio Aurea with linen sectional and warm oak joinery"
              loading="lazy"
              width={1920}
              height={1088}
              className="h-full w-full object-cover"
            />
          </Reveal>

          <div>
            <SectionHeading eyebrow="Our Story" title="The Aurea Story" rule={false} />
            <Reveal delay={80}>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Studio Aurea was founded with a simple mission — to create timeless interiors that
                blend functionality, aesthetics and soul. What started as a small design studio has
                grown into a passionate team of designers and craftsmen who are committed to
                delivering excellence in every detail.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                We take pride in understanding your needs, interpreting your vision and transforming
                it into spaces that truly reflect you.
              </p>
              <p className="mt-8 font-display text-2xl text-gold">Ananya Mehta</p>
              <p className="mt-1 text-xs font-medium">Founder &amp; Principal Designer</p>
            </Reveal>
          </div>

          <ul className="space-y-7 lg:border-l lg:border-border/70 lg:pl-10">
            {stats.map((stat, i) => (
              <Reveal as="li" key={stat.label} delay={i * 80} className="flex items-center gap-4">
                <StudioIcon name={stat.icon} className="h-8 w-8 shrink-0 text-gold" />
                <span>
                  <span className="block font-display text-3xl text-gold">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">{stat.label}</span>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Values */}
      <section className="bg-background py-20 lg:py-24">
        <div className="container-studio">
          <Reveal className="text-center">
            <p className="eyebrow">Our Values</p>
          </Reveal>
          <div className="mt-10 grid gap-10 border border-border/70 bg-sand/40 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border/70">
            {values.map((value, i) => (
              <FeatureTile key={value.title} {...value} delay={i * 80} className="lg:px-6" />
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-cream py-20 lg:py-24">
        <div className="container-studio">
          <SectionHeading
            align="center"
            eyebrow="Meet The Team"
            title="The People Behind Studio Aurea"
          />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <TeamCard key={member.name} {...member} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="bg-background py-20 lg:py-24">
        <div className="container-studio">
          <Reveal className="text-center">
            <p className="eyebrow">Awards &amp; Recognition</p>
          </Reveal>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border/70">
            {awards.map((award, i) => (
              <Reveal as="li" key={award.title} delay={i * 80} className="lg:px-6">
                <span className="grid h-12 w-12 place-items-center border border-border/70 bg-sand/50">
                  <StudioIcon name="trophy" className="h-5 w-5 text-gold" />
                </span>
                <h3 className="mt-4 font-display text-lg leading-snug">{award.title}</h3>
                <p className="mt-2 text-xs text-muted-foreground">{award.note}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CTASection image={aboutHero} />
    </SiteLayout>
  );
}
