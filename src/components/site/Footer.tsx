import { Link } from "@tanstack/react-router";
import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Monogram } from "@/components/site/StudioIcon";
import { NewsletterForm } from "@/components/site/Newsletter";
import { navLinks, services, studio } from "@/lib/site-data";

const socials = [
  { label: "Instagram", Icon: Instagram, href: "https://instagram.com" },
  { label: "Pinterest", Icon: Facebook, href: "https://pinterest.com" },
  { label: "Facebook", Icon: Facebook, href: "https://facebook.com" },
  { label: "LinkedIn", Icon: Linkedin, href: "https://linkedin.com" },
];

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-studio grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5 lg:gap-10 lg:py-20">
        <div className="lg:col-span-2 lg:pr-10">
          <Link to="/" className="flex items-center gap-3" aria-label={`${studio.name} home`}>
            <Monogram className="h-9 w-9 shrink-0 text-gold" />
            <span>
              <span className="block font-display text-lg tracking-[0.14em] uppercase">
                {studio.name}
              </span>
              <span className="mt-1 block text-[0.55rem] tracking-[0.28em] text-gold uppercase">
                {studio.tagline}
              </span>
            </span>
          </Link>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink-foreground/70">
            {studio.blurb}
          </p>
          <ul className="mt-7 flex gap-3">
            {socials.map(({ label, Icon, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-ink-foreground/25 text-ink-foreground/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Quick links">
          <h2 className="text-[0.7rem] font-medium tracking-[0.22em] uppercase">Quick Links</h2>
          <ul className="mt-5 space-y-2.5 text-sm text-ink-foreground/70">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition-colors hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Our services">
          <h2 className="text-[0.7rem] font-medium tracking-[0.22em] uppercase">Our Services</h2>
          <ul className="mt-5 space-y-2.5 text-sm text-ink-foreground/70">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link to="/services" className="transition-colors hover:text-gold">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-[0.7rem] font-medium tracking-[0.22em] uppercase">Contact Us</h2>
          <ul className="mt-5 space-y-3.5 text-sm text-ink-foreground/70">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.4} />
              <span>
                {studio.address[0]}
                <br />
                {studio.address[1]}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.4} />
              <a href={`tel:${studio.phone.replace(/\s/g, "")}`} className="hover:text-gold">
                {studio.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.4} />
              <a href={`mailto:${studio.email}`} className="hover:text-gold">
                {studio.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.4} />
              <span>{studio.hours}</span>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2 lg:col-span-5 lg:max-w-sm">
          <h2 className="text-[0.7rem] font-medium tracking-[0.22em] uppercase">Newsletter</h2>
          <p className="mt-5 text-sm text-ink-foreground/70">
            Subscribe to get interior design ideas and updates.
          </p>
          <NewsletterForm tone="dark" className="mt-5" />
        </div>
      </div>

      <div className="border-t border-ink-foreground/12">
        <p className="container-studio py-5 text-center text-xs text-ink-foreground/55">
          © {new Date().getFullYear()} {studio.name}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
