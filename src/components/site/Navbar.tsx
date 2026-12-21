import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Monogram } from "@/components/site/StudioIcon";
import { navLinks, studio } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-500",
        scrolled
          ? "border-b border-border bg-background/92 backdrop-blur-md shadow-soft"
          : "border-b border-transparent bg-background",
      )}
    >
      <nav aria-label="Primary" className="container-studio">
        <div className="grid h-18 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 lg:h-20 xl:grid-cols-[auto_minmax(0,1fr)_auto]">
          <Link to="/" className="flex min-w-0 items-center gap-3" aria-label={`${studio.name} home`}>
            <Monogram className="h-11 w-11 shrink-0 text-gold" />
            <span className="min-w-0">
              <span className="block truncate font-serif text-xl font-medium leading-none tracking-[0.08em] uppercase">
  {studio.name}
</span>
              <span className="mt-1 block truncate text-[0.6rem] font-medium tracking-[0.24em] text-gold uppercase">
                {studio.tagline}
              </span>
            </span>
          </Link>

          <ul className="hidden items-center justify-center gap-7 xl:flex">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  activeOptions={{ exact: link.to === "/" }}
                  className="relative py-2 text-[0.82rem] text-foreground/80 transition-colors hover:text-foreground [&.active]:text-foreground"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100 peer-hover:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-end gap-2">
            <Button asChild className="hidden sm:inline-flex" size="default">
              <Link to="/book-consultation">
                Book a Consultation
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-sm border border-border transition-colors hover:border-gold xl:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-border bg-background xl:hidden"
      >
        <ul className="container-studio flex flex-col py-4">
          {navLinks.map((link, i) => (
            <li key={link.to} style={{ animationDelay: `${i * 40}ms` }} className="animate-fade-up">
              <Link
                to={link.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: link.to === "/" }}
                className="block border-b border-border/60 py-3.5 font-display text-xl [&.active]:text-gold"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-5">
            <Button asChild className="w-full" size="lg">
              <Link to="/book-consultation" onClick={() => setOpen(false)}>
                Book a Consultation
                <ArrowRight />
              </Link>
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
}
