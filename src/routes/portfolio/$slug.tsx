import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowRight, Camera, CalendarDays, Clock, MapPin, Palette, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Breadcrumbs, SectionHeading } from "@/components/site/blocks";
import { Reveal } from "@/components/site/Reveal";
import { StudioIcon } from "@/components/site/StudioIcon";
import { projects } from "@/lib/site-data";

export const Route = createFileRoute("/portfolio/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Project"} — Studio Aurea Portfolio` },
      { name: "description", content: loaderData?.summary ?? "" },
      { property: "og:title", content: `${loaderData?.title ?? "Project"} — Studio Aurea` },
      { property: "og:description", content: loaderData?.summary ?? "" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectPage,
  errorComponent: () => (
    <SiteLayout>
      <p className="container-studio py-32 text-center text-sm text-muted-foreground">
        This project couldn't be loaded. Please try again.
      </p>
    </SiteLayout>
  ),
  notFoundComponent: () => (
    <SiteLayout>
      <div className="container-studio py-32 text-center">
        <h1 className="font-display text-4xl">Project not found</h1>
        <Button asChild className="mt-8">
          <Link to="/portfolio">Back to Portfolio</Link>
        </Button>
      </div>
    </SiteLayout>
  ),
});

function ProjectPage() {
  const project = Route.useLoaderData();
  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  const facts = [
    { icon: Clock, label: "Duration", value: project.duration },
    { icon: CalendarDays, label: "Year Completed", value: project.year },
    { icon: Palette, label: "Design Style", value: project.style },
    { icon: Camera, label: "Photography", value: project.photographer },
  ];

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream">
        <div className="absolute inset-0">
          <img
            src={project.image}
            alt={`${project.title} interior designed by Studio Aurea`}
            width={1200}
            height={900}
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-linear-to-r from-cream via-cream/90 to-cream/5"
            aria-hidden="true"
          />
        </div>
        <div className="container-studio relative py-14 lg:py-20">
          <div className="max-w-lg animate-fade-up">
            <Breadcrumbs
              items={[
                { label: "Home", to: "/" },
                { label: "Portfolio", to: "/portfolio" },
                { label: project.title },
              ]}
            />
            <h1 className="mt-6 font-display text-[2.4rem] leading-[1.08] sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
              {project.location}, India
            </p>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

            <dl className="mt-7 flex gap-10">
              <div>
                <dt className="text-[0.7rem] font-medium">Project Type</dt>
                <dd className="mt-1 text-xs text-muted-foreground">{project.category}</dd>
              </div>
              <div>
                <dt className="text-[0.7rem] font-medium">Project Area</dt>
                <dd className="mt-1 text-xs text-muted-foreground">{project.area}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Button asChild size="lg">
                <a href="#gallery">
                  View Project Gallery
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Button>
              <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                Share Project
                <Share2 className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="bg-background py-16 lg:py-20">
        <div className="container-studio grid gap-6 lg:grid-cols-[22rem_minmax(0,1fr)]">
          <Reveal className="border border-border/70 bg-sand/35 p-7">
            <p className="eyebrow">Project Overview</p>
            <dl className="mt-7 space-y-7">
              {[
                { icon: "clipboard", term: "Client Brief", desc: project.brief },
                { icon: "ruler", term: "The Challenge", desc: project.challenge },
                { icon: "check", term: "Our Solution", desc: project.solution },
              ].map((item) => (
                <div key={item.term} className="flex gap-4">
                  <StudioIcon name={item.icon} className="mt-0.5 h-6 w-6 shrink-0 text-gold" />
                  <div>
                    <dt className="text-sm font-medium">{item.term}</dt>
                    <dd className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {item.desc}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>

          <div>
            <Reveal className="zoom-frame aspect-16/9 border border-border/70">
              <img
                src={project.gallery[0] ?? project.image}
                alt={`Interior view of ${project.title}`}
                loading="lazy"
                width={1200}
                height={675}
                className="h-full w-full object-cover"
              />
            </Reveal>
            <Reveal
              delay={80}
              className="mt-6 grid gap-6 border border-border/70 bg-gold-soft/25 p-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3">
                  <Icon className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.4} aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-[0.7rem] font-medium">{label}</span>
                    <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                      {value}
                    </span>
                  </span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Concept & moodboard */}
      <section id="gallery" className="bg-cream py-16 lg:py-20">
        <div className="container-studio grid gap-6 lg:grid-cols-[20rem_minmax(0,1fr)]">
          <Reveal>
            <p className="eyebrow">Concept &amp; Moodboard</p>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{project.concept}</p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.gallery.map((src: string, i: number) => (
              <Reveal key={`${src}-${i}`} delay={i * 70} className="zoom-frame aspect-3/4 border border-border/70">
                <img
                  src={src}
                  alt={`${project.title} moodboard reference ${i + 1}`}
                  loading="lazy"
                  width={900}
                  height={1200}
                  className="h-full w-full object-cover"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Material palette */}
      <section className="bg-background py-16 lg:py-20">
        <div className="container-studio grid gap-6 lg:grid-cols-2">
          <Reveal className="border border-border/70 bg-sand/35 p-7">
            <p className="eyebrow">Material Palette</p>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              We used natural materials and a warm neutral palette to create a timeless and elegant
              look.
            </p>
          </Reveal>
          <Reveal delay={80} className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {project.materials.map((material: { name: string; tone: string }) => (
              <div key={material.name} className="text-center">
                <span
                  className="mx-auto block h-14 w-14 rounded-full border border-border/70"
                  style={{ background: material.tone }}
                  aria-hidden="true"
                />
                <span className="mt-3 block text-[0.7rem] text-muted-foreground">
                  {material.name}
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* More projects */}
      <section className="bg-cream py-16 lg:py-20">
        <div className="container-studio">
          <SectionHeading eyebrow="More Work" title="Other Projects You May Like" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((other, i) => (
              <Reveal
                as="article"
                key={other.slug}
                delay={i * 80}
                className="group overflow-hidden border border-border/70 bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
              >
                <Link to="/portfolio/$slug" params={{ slug: other.slug }}>
                  <div className="zoom-frame aspect-4/3">
                    <img
                      src={other.image}
                      alt={other.title}
                      loading="lazy"
                      width={1200}
                      height={900}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl transition-colors group-hover:text-gold">
                      {other.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">{other.location}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Inline CTA band */}
      <section className="bg-background pb-20">
        <Reveal className="container-studio">
          <div className="flex flex-col items-start gap-6 border border-border/70 bg-gold-soft/30 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
              <StudioIcon name="lamp" className="hidden h-10 w-10 text-gold sm:block" />
              <div>
                <p className="text-xs text-gold">Have a project in mind?</p>
                <p className="mt-2 font-display text-2xl">
                  Let's create something extraordinary together.
                </p>
              </div>
            </div>
            <Button asChild size="lg">
              <Link to="/contact">
                Book a Consultation
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </SiteLayout>
  );
}
