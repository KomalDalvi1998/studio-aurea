import { createFileRoute } from "@tanstack/react-router";
import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CTASection, PageHero } from "@/components/site/blocks";
import { ProjectCard } from "@/components/site/cards";
import project1 from "@/assets/project-1.jpg";
import heroLiving from "@/assets/hero-living.jpg";
import { projectCategories, projects } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: "Portfolio — Interior Design Projects by Studio Aurea" },
      {
        name: "description",
        content:
          "Browse residential, commercial, hospitality and renovation interior design projects completed by Studio Aurea across India.",
      },
      { property: "og:title", content: "Spaces Designed With Purpose And Passion" },
      {
        property: "og:description",
        content: "A curated collection of our finest residential and commercial projects.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [category, setCategory] = useState<string>("All Projects");
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      projects.filter((project) => {
        const matchesCategory = category === "All Projects" || project.category === category;
        const q = query.trim().toLowerCase();
        const matchesQuery =
          !q ||
          project.title.toLowerCase().includes(q) ||
          project.location.toLowerCase().includes(q) ||
          project.category.toLowerCase().includes(q);
        return matchesCategory && matchesQuery;
      }),
    [category, query],
  );

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Our Portfolio"
        title={
          <>
            Spaces Designed
            <br />
            With Purpose
            <br />
            And Passion.
          </>
        }
        text="Explore a curated collection of our finest residential and commercial projects."
        image={project1}
        imageAlt="Neutral living room with linen sofa and warm wood accents by Studio Aurea"
        action={false}
      />

      <section className="bg-background py-14 lg:py-20">
        <div className="container-studio">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <ul className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
              {projectCategories.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={category === item}
                    onClick={() => setCategory(item)}
                    className={cn(
                      "rounded-sm px-4 py-2.5 text-xs transition-all duration-300",
                      category === item
                        ? "bg-primary text-primary-foreground"
                        : "bg-transparent text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex w-full items-center gap-2 sm:w-auto">
              <div className="relative min-w-0 flex-1 sm:w-64 sm:flex-none">
                <label htmlFor="project-search" className="sr-only">
                  Search projects
                </label>
                <input
                  id="project-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects..."
                  className="h-11 w-full rounded-sm border border-border bg-card pr-10 pl-4 text-sm outline-none transition-colors focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/30"
                />
                <Search
                  className="pointer-events-none absolute top-3.5 right-3.5 h-4 w-4 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
              <span className="flex h-11 shrink-0 items-center gap-2 rounded-sm border border-border px-4 text-xs text-muted-foreground">
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                {filtered.length} shown
              </span>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, i) => (
              <ProjectCard key={project.slug} project={project} delay={(i % 3) * 80} />
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="py-20 text-center text-sm text-muted-foreground">
              No projects match that search yet. Try another category or keyword.
            </p>
          ) : null}
        </div>
      </section>

      <CTASection
        eyebrow="Have a project in mind?"
        title="Let's Create Something Extraordinary Together."
        image={heroLiving}
      />
    </SiteLayout>
  );
}
