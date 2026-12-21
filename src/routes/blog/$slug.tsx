import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Facebook, Linkedin, Mail, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal } from "@/components/site/Reveal";
import { StudioIcon } from "@/components/site/StudioIcon";
import team1 from "@/assets/team-1.jpg";
import { posts } from "@/lib/site-data";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Article"} — Studio Aurea Blog` },
      { name: "description", content: loaderData?.excerpt ?? "" },
      { property: "og:title", content: loaderData?.title ?? "Studio Aurea Blog" },
      { property: "og:description", content: loaderData?.excerpt ?? "" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BlogPost,
  errorComponent: () => (
    <SiteLayout>
      <p className="container-studio py-32 text-center text-sm text-muted-foreground">
        This article couldn't be loaded. Please try again.
      </p>
    </SiteLayout>
  ),
  notFoundComponent: () => (
    <SiteLayout>
      <div className="container-studio py-32 text-center">
        <h1 className="font-display text-4xl">Article not found</h1>
        <Button asChild className="mt-8">
          <Link to="/blog">Back to Blog</Link>
        </Button>
      </div>
    </SiteLayout>
  ),
});

function BlogPost() {
  const post = Route.useLoaderData();
  const popular = posts.filter((p) => p.slug !== post.slug).slice(0, 4);
  const toc = post.sections.map((s: { heading: string }) => s.heading);

  return (
    <SiteLayout>
      <article>
        {/* Hero */}
        <header className="relative overflow-hidden bg-cream">
          <div className="absolute inset-0">
            <img
              src={post.image}
              alt=""
              aria-hidden="true"
              width={1200}
              height={800}
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-linear-to-r from-cream via-cream/92 to-cream/10"
              aria-hidden="true"
            />
          </div>
          <div className="container-studio relative py-14 lg:py-20">
            <div className="max-w-xl animate-fade-up">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-gold"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Blog
              </Link>
              <p className="eyebrow mt-8">{post.category}</p>
              <h1 className="mt-4 font-display text-[2.3rem] leading-[1.1] sm:text-5xl">
                {post.title}
              </h1>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
              <div className="mt-8 flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
                <span className="flex items-center gap-3">
                  <img
                    src={team1}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    width={80}
                    height={80}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                  By {post.author}
                </span>
                <span className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
                <span>{post.date}</span>
                <span className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="bg-background py-16 lg:py-20">
          <div className="container-studio grid gap-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14">
            {/* Body */}
            <div className="max-w-2xl">
              <Reveal>
                <h2 className="font-display text-2xl">Introduction</h2>
                {post.intro.map((para: string) => (
                  <p key={para} className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {para}
                  </p>
                ))}
              </Reveal>

              {post.sections.map(
                (section: { heading: string; body: string; image?: string }, i: number) => (
                  <Reveal key={section.heading} delay={i * 40} className="mt-12">
                    <h2 id={`section-${i}`} className="font-display text-2xl">
                      {section.heading}
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {section.body}
                    </p>
                    {section.image ? (
                      <div className="zoom-frame mt-6 aspect-16/9 border border-border/70">
                        <img
                          src={section.image}
                          alt={section.heading}
                          loading="lazy"
                          width={1200}
                          height={675}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : null}
                  </Reveal>
                ),
              )}

              <Reveal className="mt-12">
                <figure className="border border-border/70 bg-gold-soft/25 p-8 text-center">
                  <Quote className="mx-auto h-6 w-6 text-gold" strokeWidth={1.4} aria-hidden="true" />
                  <blockquote className="mt-4 font-display text-xl leading-relaxed italic">
                    {post.quote}
                  </blockquote>
                </figure>
              </Reveal>

              <Reveal className="mt-12">
                <h2 className="font-display text-2xl">Conclusion</h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {post.conclusion}
                </p>
              </Reveal>

              <div className="mt-10 flex items-center gap-4 border-t border-border/70 pt-6">
                <span className="text-xs text-muted-foreground">Share this post</span>
                {[
                  { Icon: Facebook, label: "Share on Facebook" },
                  { Icon: Linkedin, label: "Share on LinkedIn" },
                  { Icon: Mail, label: "Share by email" },
                ].map(({ Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-border transition-colors hover:border-gold hover:text-gold"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-8" aria-label="Article sidebar">
              <div className="border border-border/70 bg-cream p-6">
                <h2 className="eyebrow">About The Author</h2>
                <div className="mt-5 flex items-center gap-4">
                  <img
                    src={team1}
                    alt="Ananya Mehta, Founder and Principal Designer"
                    loading="lazy"
                    width={120}
                    height={120}
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <span>
                    <span className="block text-sm font-medium">{post.author}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      Studio Aurea Design Team
                    </span>
                  </span>
                </div>
                <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                  Our designers write about materials, light, layout and the quiet decisions that
                  make interiors feel timeless.
                </p>
              </div>

              <div className="border border-border/70 bg-cream p-6">
                <h2 className="eyebrow">Table Of Contents</h2>
                <ol className="mt-5 space-y-2.5 text-sm">
                  {toc.map((heading: string, i: number) => (
                    <li key={heading}>
                      <a href={`#section-${i}`} className="link-underline text-muted-foreground">
                        {heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="border border-border/70 bg-cream p-6">
                <h2 className="eyebrow">Popular Posts</h2>
                <ul className="mt-5 space-y-4">
                  {popular.map((other) => (
                    <li key={other.slug}>
                      <Link
                        to="/blog/$slug"
                        params={{ slug: other.slug }}
                        className="group flex gap-3"
                      >
                        <span className="zoom-frame h-14 w-16 shrink-0 border border-border/70">
                          <img
                            src={other.image}
                            alt=""
                            loading="lazy"
                            width={160}
                            height={140}
                            className="h-full w-full object-cover"
                          />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm leading-snug transition-colors group-hover:text-gold">
                            {other.title}
                          </span>
                          <span className="mt-1 block text-[0.7rem] text-muted-foreground">
                            {other.date}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-border/70 bg-gold-soft/30 p-6">
                <p className="flex items-center gap-2 text-xs text-gold">
                  <StudioIcon name="lamp" className="h-5 w-5" />
                  Have a project in mind?
                </p>
                <p className="mt-3 font-display text-xl leading-snug">
                  Let's create something extraordinary together.
                </p>
                <Button asChild className="mt-5 w-full">
                  <Link to="/contact">
                    Book a Consultation
                    <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </SiteLayout>
  );
}
