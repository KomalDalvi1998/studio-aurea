import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero, Pagination } from "@/components/site/blocks";
import { BlogCard } from "@/components/site/cards";
import { NewsletterForm } from "@/components/site/Newsletter";
import { Reveal } from "@/components/site/Reveal";
import { StudioIcon } from "@/components/site/StudioIcon";
import blog1 from "@/assets/blog-1.jpg";
import heroLiving from "@/assets/hero-living.jpg";
import { blogCategories, posts } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const PER_PAGE = 6;

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — Interior Design Ideas & Insights | Studio Aurea" },
      {
        name: "description",
        content:
          "Expert tips, design trends and behind-the-scenes stories to help you create spaces that are beautiful, functional and timeless.",
      },
      { property: "og:title", content: "Ideas, Inspiration And Interior Insights" },
      {
        property: "og:description",
        content: "Interior design trends, guides and studio stories from Studio Aurea.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Blog,
});

function Blog() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = !category || post.category === category;
      const matchesQuery =
        !q || post.title.toLowerCase().includes(q) || post.excerpt.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const pageItems = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  const popular = posts.slice(0, 4);

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Our Blog"
        title={
          <>
            Ideas, Inspiration
            <br />
            And Interior Insights
          </>
        }
        text="Explore expert tips, design trends and behind-the-scenes stories to help you create spaces that are beautiful, functional and timeless."
        image={blog1}
        imageAlt="Warm dining area with round wooden table and arched niche shelving"
        action={false}
      />

      <section className="bg-background py-16 lg:py-20">
        <div className="container-studio grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12">
          <div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pageItems.map((post, i) => (
                <BlogCard key={post.slug} post={post} delay={(i % 3) * 80} />
              ))}
            </div>

            {pageItems.length === 0 ? (
              <p className="py-16 text-center text-sm text-muted-foreground">
                No articles match that search yet.
              </p>
            ) : null}

            <div className="mt-12">
              <Pagination page={current} total={totalPages} onChange={setPage} />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-10" aria-label="Blog sidebar">
            <div className="relative">
              <label htmlFor="blog-search" className="sr-only">
                Search blog posts
              </label>
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search blog posts..."
                className="h-11 w-full rounded-sm border border-border bg-card pr-10 pl-4 text-sm outline-none transition-colors focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/30"
              />
              <Search
                className="pointer-events-none absolute top-3.5 right-3.5 h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />
            </div>

            <div>
              <h2 className="eyebrow border-b border-border/70 pb-3">Categories</h2>
              <ul className="mt-4 space-y-1">
                {blogCategories.map((item) => (
                  <li key={item.name}>
                    <button
                      type="button"
                      onClick={() => {
                        setCategory(category === item.name ? null : item.name);
                        setPage(1);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 py-2 text-left text-sm transition-colors",
                        category === item.name ? "text-gold" : "hover:text-gold",
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <StudioIcon name="flower" className="h-4 w-4 shrink-0 text-gold" />
                        <span className="truncate">{item.name}</span>
                      </span>
                      <span className="shrink-0 text-xs text-muted-foreground">({item.count})</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="eyebrow border-b border-border/70 pb-3">Popular Posts</h2>
              <ul className="mt-4 space-y-4">
                {popular.map((post) => (
                  <li key={post.slug}>
                    <Link
                      to="/blog/$slug"
                      params={{ slug: post.slug }}
                      className="group flex gap-3"
                    >
                      <span className="zoom-frame h-14 w-16 shrink-0 border border-border/70">
                        <img
                          src={post.image}
                          alt=""
                          loading="lazy"
                          width={160}
                          height={140}
                          className="h-full w-full object-cover"
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm leading-snug transition-colors group-hover:text-gold">
                          {post.title}
                        </span>
                        <span className="mt-1 block text-[0.7rem] text-muted-foreground">
                          {post.date}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Reveal className="border border-border/70 bg-cream">
              <div className="zoom-frame aspect-4/3">
                <img
                  src={heroLiving}
                  alt="Warm minimal living room designed by Studio Aurea"
                  loading="lazy"
                  width={1920}
                  height={1088}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <p className="font-display text-xl leading-snug">
                  Let's Create Something Extraordinary Together
                </p>
                <Button asChild className="mt-5 w-full">
                  <Link to="/contact">
                    Book a Consultation
                    <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <section className="bg-cream pb-20">
        <Reveal className="container-studio">
          <div className="flex flex-col items-start gap-6 border border-border/70 bg-gold-soft/30 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-2xl text-gold">Stay Inspired</p>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Subscribe to our newsletter for the latest design ideas, tips and studio updates.
              </p>
            </div>
            <NewsletterForm className="sm:max-w-sm" />
          </div>
        </Reveal>
      </section>
    </SiteLayout>
  );
}
