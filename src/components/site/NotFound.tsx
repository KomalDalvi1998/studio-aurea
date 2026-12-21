import { Link } from "@tanstack/react-router";
import { ArrowRight, Home, Layers, Mail, Newspaper, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal } from "@/components/site/Reveal";
import notFoundImage from "@/assets/about-hero.jpg";
import { studio } from "@/lib/site-data";

const quickLinks = [
  { to: "/", label: "Home", text: "Back to the studio homepage", Icon: Home },
  { to: "/services", label: "Services", text: "Explore what we design", Icon: Sparkles },
  { to: "/portfolio", label: "Portfolio", text: "Browse completed projects", Icon: Layers },
  { to: "/blog", label: "Blog", text: "Ideas and interior insights", Icon: Newspaper },
  { to: "/contact", label: "Contact", text: "Talk to our design team", Icon: Mail },
] as const;

export function NotFoundPage() {
  return (
    <SiteLayout>
      <section className="bg-cream py-16 lg:py-24">
        <div className="container-studio grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow">Error 404</p>
            <p className="mt-4 font-display text-[5.5rem] leading-none text-gold sm:text-[7rem]">404</p>
            <h1 className="mt-4 font-display text-3xl leading-[1.15] text-balance sm:text-4xl lg:text-[2.7rem]">
              Oops! This Page Can't Be Found
            </h1>
            <span className="gold-rule mt-7" aria-hidden="true" />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              The page you're looking for may have been moved, renamed or never existed. Let's guide
              you back to something beautiful.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/">
                  Back to Home
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/portfolio">View Portfolio</Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120} className="zoom-frame aspect-4/3 border border-border/70">
            <img
              src={notFoundImage}
              alt="Warm, arched interior designed by Studio Aurea"
              loading="lazy"
              width={1200}
              height={900}
              className="h-full w-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-16 lg:py-20">
        <div className="container-studio">
          <Reveal>
            <h2 className="text-center font-display text-3xl">Helpful Links</h2>
            <span className="gold-rule mx-auto mt-6" aria-hidden="true" />
          </Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {quickLinks.map(({ to, label, text, Icon }, i) => (
              <Reveal as="li" key={to} delay={i * 70}>
                <Link
                  to={to}
                  className="group flex h-full flex-col border border-border/70 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-soft"
                >
                  <Icon className="h-7 w-7 text-gold" strokeWidth={1.3} aria-hidden="true" />
                  <span className="mt-5 font-display text-xl">{label}</span>
                  <span className="mt-2 text-xs leading-relaxed text-muted-foreground">{text}</span>
                </Link>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={120} className="mt-12 border border-border/70 bg-cream p-8 text-center">
            <h3 className="font-display text-2xl">Still Need Help?</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Call us at{" "}
              <a href={`tel:${studio.phone.replace(/\s/g, "")}`} className="text-gold link-underline">
                {studio.phone}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${studio.email}`} className="text-gold link-underline">
                {studio.email}
              </a>
              .
            </p>
            <Button asChild size="lg" className="mt-7">
              <Link to="/book-consultation">
                Book a Consultation
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
