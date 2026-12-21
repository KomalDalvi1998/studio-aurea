import { Link } from "@tanstack/react-router";
import { ArrowRight, Instagram, Linkedin, Quote } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { StudioIcon } from "@/components/site/StudioIcon";
import type { Post, Project, Service } from "@/lib/site-data";
import { cn } from "@/lib/utils";

/* ---------------- Project card ---------------- */

export function ProjectCard({
  project,
  delay = 0,
  showCategory = true,
}: {
  project: Project;
  delay?: number;
  showCategory?: boolean;
}) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className="group h-full overflow-hidden border border-border/70 bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
    >
      <Link to="/portfolio/$slug" params={{ slug: project.slug }} className="block">
        <div className="zoom-frame aspect-4/3">
          <img
            src={project.image}
            alt={`${project.title} — ${project.category} interior design in ${project.location}`}
            loading="lazy"
            width={1200}
            height={900}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="p-5">
          {showCategory ? (
            <span className="inline-block bg-gold-soft px-2.5 py-1 text-[0.6rem] tracking-[0.18em] text-foreground/70 uppercase">
              {project.category}
            </span>
          ) : null}
          <h3 className="mt-3 font-display text-xl transition-colors group-hover:text-gold">
            {project.title}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">{project.location}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-xs text-gold">
            View Project
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

/* ---------------- Service card ---------------- */

export function ServiceCard({ service, delay = 0 }: { service: Service; delay?: number }) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className="group h-full overflow-hidden border border-border/70 bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="px-6 pt-8 pb-6 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold-soft/60 transition-colors duration-500 group-hover:bg-gold-soft">
          <StudioIcon name={service.icon} className="h-6 w-6 text-gold" />
        </span>
        <h3 className="mt-5 font-display text-xl">{service.title}</h3>
        <p className="mx-auto mt-3 max-w-[15rem] text-xs leading-relaxed text-muted-foreground">
          {service.text}
        </p>
        <Link
          to="/contact"
          className="mt-5 inline-flex items-center gap-1.5 text-xs text-gold link-underline"
        >
          Learn More
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="zoom-frame mx-4 mb-4 aspect-16/10">
        <img
          src={service.image}
          alt={`${service.title} project by Studio Aurea`}
          loading="lazy"
          width={1200}
          height={750}
          className="h-full w-full object-cover"
        />
      </div>
    </Reveal>
  );
}

/* ---------------- Compact service / value / feature tile ---------------- */

export function FeatureTile({
  icon,
  title,
  text,
  delay = 0,
  className,
}: {
  icon: string;
  title: string;
  text: string;
  delay?: number;
  className?: string;
}) {
  return (
    <Reveal delay={delay} className={cn("group text-center", className)}>
      <StudioIcon
        name={icon}
        className="mx-auto h-8 w-8 text-gold transition-transform duration-500 group-hover:-translate-y-1"
      />
      <h3 className="mt-4 text-sm font-medium tracking-wide">{title}</h3>
      <p className="mx-auto mt-2.5 max-w-[16rem] text-xs leading-relaxed text-muted-foreground">
        {text}
      </p>
    </Reveal>
  );
}

/* ---------------- Blog card ---------------- */

export function BlogCard({ post, delay = 0 }: { post: Post; delay?: number }) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className="group flex h-full flex-col overflow-hidden border border-border/70 bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
    >
      <Link to="/blog/$slug" params={{ slug: post.slug }} className="flex h-full flex-col">
        <div className="zoom-frame aspect-16/10">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            width={1200}
            height={750}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <p className="eyebrow">{post.category}</p>
          <h3 className="mt-3 font-display text-xl leading-snug transition-colors group-hover:text-gold">
            {post.title}
          </h3>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{post.excerpt}</p>
          <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4 text-[0.7rem] text-muted-foreground">
            <span>
              {post.date} • {post.readTime}
            </span>
            <ArrowRight className="h-4 w-4 text-gold transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

/* ---------------- Testimonial card ---------------- */

export function TestimonialCard({
  quote,
  name,
  location,
  delay = 0,
}: {
  quote: string;
  name: string;
  location: string;
  delay?: number;
}) {
  return (
    <Reveal
      as="figure"
      delay={delay}
      className="flex h-full flex-col border border-border/70 bg-cream p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-soft"
    >
      <Quote className="h-6 w-6 text-gold" strokeWidth={1.4} aria-hidden="true" />
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/85">
        “{quote}”
      </blockquote>
      <figcaption className="mt-6">
        <span className="block text-sm font-medium">— {name}</span>
        <span className="mt-1 block text-xs text-muted-foreground">{location}</span>
      </figcaption>
    </Reveal>
  );
}

/* ---------------- Team card ---------------- */

export function TeamCard({
  name,
  role,
  image,
  delay = 0,
}: {
  name: string;
  role: string;
  image: string;
  delay?: number;
}) {
  return (
    <Reveal as="article" delay={delay} className="group">
      <div className="zoom-frame aspect-4/3 border border-border/70">
        <img
          src={image}
          alt={`${name}, ${role} at Studio Aurea`}
          loading="lazy"
          width={900}
          height={675}
          className="h-full w-full object-cover"
        />
      </div>
      <h3 className="mt-4 font-display text-lg">{name}</h3>
      <p className="mt-1 text-xs text-muted-foreground">{role}</p>
      <div className="mt-3 flex gap-3 text-muted-foreground">
        <a href="https://linkedin.com" target="_blank" rel="noreferrer noopener" aria-label={`${name} on LinkedIn`}>
          <Linkedin className="h-4 w-4 transition-colors hover:text-gold" strokeWidth={1.4} />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer noopener" aria-label={`${name} on Instagram`}>
          <Instagram className="h-4 w-4 transition-colors hover:text-gold" strokeWidth={1.4} />
        </a>
      </div>
    </Reveal>
  );
}
