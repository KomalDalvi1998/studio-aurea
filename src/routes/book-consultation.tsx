import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, Loader2, MessageSquare, PencilRuler, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CTASection, PageHero, SectionHeading } from "@/components/site/blocks";
import { FaqAccordion } from "@/components/site/process";
import { Reveal } from "@/components/site/Reveal";
import aboutHero from "@/assets/about-hero.jpg";
import { consultationSchema, fieldErrors, submitConsultationRequest } from "@/lib/forms";
import { studio } from "@/lib/site-data";

export const Route = createFileRoute("/book-consultation")({
  head: () => ({
    meta: [
      { title: "Book a Consultation — Studio Aurea Interior Design" },
      {
        name: "description",
        content:
          "Book a free 45-minute interior design consultation with Studio Aurea. Share your project type, budget and location and our team will confirm within 24 hours.",
      },
      { property: "og:title", content: "Book a Free Design Consultation — Studio Aurea" },
      {
        property: "og:description",
        content:
          "Tell us about your space and budget. Our Bangalore design team will get in touch within 24 hours.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://elegant-dwellings-ds.lovable.app/book-consultation" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Interior Design Consultation",
          provider: { "@type": "InteriorDesignBusiness", name: "Studio Aurea" },
          areaServed: "Bangalore, India",
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        }),
      },
    ],
  }),
  component: BookConsultation,
});

const projectTypes = [
  "Residential Interior Design",
  "Commercial Interior Design",
  "Renovation",
  "Custom Furniture",
  "Styling & Décor",
];

const budgets = ["Under ₹5 lakh", "₹5 – 15 lakh", "₹15 – 30 lakh", "₹30 lakh +"];
const times = ["10:00 AM – 12:00 PM", "12:00 PM – 3:00 PM", "3:00 PM – 5:00 PM", "5:00 PM – 7:00 PM"];

const steps = [
  {
    Icon: MessageSquare,
    title: "We Review Your Brief",
    text: "Our team studies your requirement, space type and budget before reaching out.",
  },
  {
    Icon: Phone,
    title: "Intro Call Within 24 Hours",
    text: "A designer calls you to understand your vision and answer initial questions.",
  },
  {
    Icon: CalendarCheck,
    title: "Studio Or Site Visit",
    text: "We meet at our Indiranagar studio or visit your space to take measurements.",
  },
  {
    Icon: PencilRuler,
    title: "Concept & Proposal",
    text: "You receive a tailored design direction, timeline and transparent estimate.",
  },
];

const inputClass =
  "h-12 w-full rounded-sm border border-input bg-card px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/30";

function BookConsultation() {
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const parsed = consultationSchema.safeParse({
      name: data["name"],
      email: data["email"],
      phone: data["phone"],
      project_type: data["projectType"],
      budget: data["budget"],
      location: data["location"],
      preferred_date: data["preferredDate"] ?? "",
      preferred_time: data["preferredTime"] ?? "",
      message: data["message"] ?? "",
    });

    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      toast.error("Please check the form", { description: "Some details are missing or invalid." });
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      await submitConsultationRequest(parsed.data);
      form.reset();
      setSent(true);
      toast.success("Consultation requested", {
        description: "Thank you — we'll confirm your slot within 24 hours.",
      });
    } catch {
      toast.error("Request could not be sent", {
        description: `Please try again or call us at ${studio.phone}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const errorFor = (key: string) =>
    errors[key] ? (
      <p role="alert" className="mt-1.5 text-xs text-destructive">
        {errors[key]}
      </p>
    ) : null;

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Book Consultation"
        title={
          <>
            Let's Plan Your
            <br />
            Dream Space
          </>
        }
        text="Share a few details about your project and our design team will get in touch within 24 hours to schedule your complimentary consultation."
        image={aboutHero}
        imageAlt="Studio Aurea designers reviewing material samples at a consultation table"
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Book Consultation" }]}
        action={false}
      />

      <section className="bg-background py-16 lg:py-20">
        <div className="container-studio grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
          <Reveal>
            <h2 className="font-display text-3xl">Consultation Details</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              All fields marked required help us prepare properly for your first call.
            </p>

            {sent ? (
              <div
                role="status"
                className="mt-8 border border-gold/40 bg-gold-soft/40 p-6 text-sm leading-relaxed"
              >
                <p className="font-display text-xl">Thank you — your request is in.</p>
                <p className="mt-2 text-muted-foreground">
                  A Studio Aurea designer will contact you within 24 hours to confirm your slot. In
                  the meantime, explore our{" "}
                  <Link to="/portfolio" className="text-gold link-underline">
                    recent projects
                  </Link>
                  .
                </p>
                <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
                  Book another consultation
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-8 grid gap-4 sm:grid-cols-2" noValidate>
                <div>
                  <label htmlFor="name" className="eyebrow mb-2 block">
                    Full Name *
                  </label>
                  <input id="name" name="name" placeholder="Your Name" className={inputClass} />
                  {errorFor("name")}
                </div>
                <div>
                  <label htmlFor="phone" className="eyebrow mb-2 block">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 00000 00000"
                    className={inputClass}
                  />
                  {errorFor("phone")}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="email" className="eyebrow mb-2 block">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                  {errorFor("email")}
                </div>
                <div>
                  <label htmlFor="projectType" className="eyebrow mb-2 block">
                    Project Type *
                  </label>
                  <select id="projectType" name="projectType" defaultValue="" className={inputClass}>
                    <option value="" disabled>
                      Select project type
                    </option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errorFor("project_type")}
                </div>
                <div>
                  <label htmlFor="budget" className="eyebrow mb-2 block">
                    Budget Range *
                  </label>
                  <select id="budget" name="budget" defaultValue="" className={inputClass}>
                    <option value="" disabled>
                      Select budget range
                    </option>
                    {budgets.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                  {errorFor("budget")}
                </div>
                <div>
                  <label htmlFor="location" className="eyebrow mb-2 block">
                    Project Location *
                  </label>
                  <input
                    id="location"
                    name="location"
                    placeholder="City / Area"
                    className={inputClass}
                  />
                  {errorFor("location")}
                </div>
                <div>
                  <label htmlFor="preferredDate" className="eyebrow mb-2 block">
                    Preferred Date
                  </label>
                  <input id="preferredDate" name="preferredDate" type="date" className={inputClass} />
                  {errorFor("preferred_date")}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="preferredTime" className="eyebrow mb-2 block">
                    Preferred Time Slot
                  </label>
                  <select id="preferredTime" name="preferredTime" defaultValue="" className={inputClass}>
                    <option value="">No preference</option>
                    {times.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="eyebrow mb-2 block">
                    Tell Us About Your Space
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Size, rooms, style preferences, timeline…"
                    className="w-full rounded-sm border border-input bg-card px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/30"
                  />
                  {errorFor("message")}
                </div>
                <div className="flex items-start gap-3 sm:col-span-2">
                  <input
                    id="consent"
                    name="consent"
                    type="checkbox"
                    required
                    className="mt-0.5 h-4 w-4 accent-[var(--gold)]"
                  />
                  <label htmlFor="consent" className="text-xs text-muted-foreground">
                    I agree to be contacted about my enquiry as described in the Privacy Policy.
                  </label>
                </div>
                <div className="sm:col-span-2">
                  <Button type="submit" size="lg" disabled={submitting}>
                    {submitting ? (
                      <>
                        Sending
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        Request Consultation
                        <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </Reveal>

          <Reveal delay={100} className="h-fit bg-cream p-7">
            <h2 className="font-display text-2xl">What Happens Next?</h2>
            <span className="gold-rule mt-5" aria-hidden="true" />
            <ol className="mt-7 space-y-6">
              {steps.map(({ Icon, title, text }, i) => (
                <li key={title} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold-soft/70">
                    <Icon className="h-5 w-5 text-gold" strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-medium">
                      {i + 1}. {title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 border-t border-border/70 pt-6 text-sm">
              <p className="eyebrow">Prefer To Talk?</p>
              <a
                href={`tel:${studio.phone.replace(/\s/g, "")}`}
                className="mt-3 block hover:text-gold"
              >
                {studio.phone}
              </a>
              <p className="mt-1 text-xs text-muted-foreground">{studio.hours}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-20">
        <div className="container-studio max-w-3xl">
          <SectionHeading
            eyebrow="Good To Know"
            title="Consultation FAQs"
            align="center"
            className="mx-auto"
          />
          <div className="mt-10">
            <FaqAccordion />
          </div>
        </div>
      </section>

      <CTASection
        title="Every Great Space Starts With A Conversation"
        text="Tell us about your project and let's design something you'll love coming home to."
        image={aboutHero}
      />
    </SiteLayout>
  );
}
