import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CTASection, PageHero, SectionHeading } from "@/components/site/blocks";
import { FaqAccordion } from "@/components/site/process";
import { Reveal } from "@/components/site/Reveal";
import aboutHero from "@/assets/about-hero.jpg";
import blog1 from "@/assets/blog-1.jpg";
import { studio } from "@/lib/site-data";
import { contactSchema, fieldErrors, submitContactMessage } from "@/lib/forms";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Studio Aurea — Interior Designers in Bangalore" },
      {
        name: "description",
        content:
          "Have a project in mind? Call +91 98765 43210, email hello@studioaurea.in or send us a message and our team will reply within 24 hours.",
      },
      { property: "og:title", content: "We'd Love To Hear From You — Studio Aurea" },
      {
        property: "og:description",
        content: "Book a consultation with our interior design team in Indiranagar, Bangalore.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const projectTypes = [
  "Residential Interior Design",
  "Commercial Interior Design",
  "Renovation",
  "Custom Furniture",
  "Styling & Décor",
];

const budgets = ["Under ₹5 lakh", "₹5 – 15 lakh", "₹15 – 30 lakh", "₹30 lakh +"];

const inputClass =
  "h-12 w-full rounded-sm border border-input bg-card px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/30";

function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const parsed = contactSchema.safeParse({
      name: data["name"],
      email: data["email"],
      phone: data["phone"],
      project_type: data["projectType"],
      budget: data["budget"],
      message: data["message"],
    });

    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      toast.error("Please check the form", {
        description: "Some details are missing or invalid.",
      });
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      await submitContactMessage(parsed.data);
      form.reset();
      toast.success("Message sent", {
        description: "Thank you — our team will get back to you within 24 hours.",
      });
    } catch {
      toast.error("Message could not be sent", {
        description: "Please try again, or call us at +91 98765 43210.",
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
        eyebrow="Contact Us"
        title={
          <>
            We'd Love To Hear
            <br />
            From You
          </>
        }
        text="Have a project in mind or just want to say hello? We're here to help you create beautiful, functional spaces you'll love."
        image={aboutHero}
        imageAlt="Studio Aurea reception with cream armchairs and a round table"
      />

      {/* Form + details */}
      <section className="bg-background py-16 lg:py-20">
        <div className="container-studio grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
          <Reveal>
            <h2 className="font-display text-3xl">Send Us A Message</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Fill out the form and our team will get back to you within 24 hours.
            </p>

            <form onSubmit={onSubmit} className="mt-8 grid gap-4 sm:grid-cols-2" noValidate>
              <div>
                <label htmlFor="name" className="sr-only">
                  Your name
                </label>
                <input id="name" name="name" required placeholder="Your Name" className={inputClass} />
                {errorFor("name")}
              </div>
              <div>
                <label htmlFor="phone" className="sr-only">
                  Phone number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="Phone Number"
                  className={inputClass}
                />
                {errorFor("phone")}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="email" className="sr-only">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="Email Address"
                  className={inputClass}
                />
                {errorFor("email")}
              </div>
              <div>
                <label htmlFor="projectType" className="sr-only">
                  Project type
                </label>
                <select id="projectType" name="projectType" required defaultValue="" className={inputClass}>
                  <option value="" disabled>
                    Project Type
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
                <label htmlFor="budget" className="sr-only">
                  Budget range
                </label>
                <select id="budget" name="budget" required defaultValue="" className={inputClass}>
                  <option value="" disabled>
                    Budget Range
                  </option>
                  {budgets.map((budget) => (
                    <option key={budget} value={budget}>
                      {budget}
                    </option>
                  ))}
                </select>
                {errorFor("budget")}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="sr-only">
                  Tell us about your project
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell us about your project"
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
                  I agree to the{" "}
                  <span className="text-gold">Privacy Policy</span> and{" "}
                  <span className="text-gold">Terms of Use</span>.
                </label>
              </div>
              <div className="sm:col-span-2">
                <Button type="submit" size="lg" disabled={submitting}>
                  {submitting ? "Sending..." : "Send Message"}
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </div>
            </form>
          </Reveal>

          <Reveal delay={100} className="h-fit bg-cream p-7">
            <ul className="space-y-7">
              <li className="flex gap-4">
                <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-gold" strokeWidth={1.3} />
                <div>
                  <h3 className="eyebrow">Visit Our Studio</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {studio.address[0]}
                    <br />
                    {studio.address[1]}
                  </p>
                  <a
                    href="https://maps.google.com/?q=Indiranagar+Bangalore"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs text-gold link-underline"
                  >
                    Get Directions <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-0.5 h-6 w-6 shrink-0 text-gold" strokeWidth={1.3} />
                <div>
                  <h3 className="eyebrow">Call Us</h3>
                  <a
                    href={`tel:${studio.phone.replace(/\s/g, "")}`}
                    className="mt-2 block text-sm hover:text-gold"
                  >
                    {studio.phone}
                  </a>
                  <p className="mt-1 text-xs text-muted-foreground">{studio.hours}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-0.5 h-6 w-6 shrink-0 text-gold" strokeWidth={1.3} />
                <div>
                  <h3 className="eyebrow">Email Us</h3>
                  <a href={`mailto:${studio.email}`} className="mt-2 block text-sm hover:text-gold">
                    {studio.email}
                  </a>
                  <p className="mt-1 text-xs text-muted-foreground">We'll reply within 24 hours</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-0.5 h-6 w-6 shrink-0 text-gold" strokeWidth={1.3} />
                <div>
                  <h3 className="eyebrow">Business Hours</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Monday – Saturday
                    <br />
                    10:00 AM – 7:00 PM
                    <br />
                    Sunday: Closed
                  </p>
                </div>
              </li>
            </ul>

            <h3 className="eyebrow mt-8">Follow Us</h3>
            <ul className="mt-4 flex gap-3">
              {[
                { Icon: Instagram, label: "Instagram" },
                { Icon: Facebook, label: "Facebook" },
                { Icon: Linkedin, label: "LinkedIn" },
              ].map(({ Icon, label }) => (
                <li key={label}>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`Studio Aurea on ${label}`}
                    className="grid h-10 w-10 place-items-center rounded-full border border-border transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream py-16 lg:py-20">
        <div className="container-studio grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal className="zoom-frame aspect-4/3 h-fit border border-border/70">
            <img
              src={blog1}
              alt="Dining area designed by Studio Aurea with round table and arched shelving"
              loading="lazy"
              width={1200}
              height={800}
              className="h-full w-full object-cover"
            />
          </Reveal>
          <div>
            <SectionHeading eyebrow="Good To Know" title="Frequently Asked Questions" />
            <div className="mt-8">
              <FaqAccordion />
            </div>
            <p className="mt-8 text-sm text-muted-foreground">
              Still have a question?{" "}
              <Link to="/process" className="text-gold link-underline">
                See how we work
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CTASection
        title="Let's Create Something Extraordinary Together"
        text="Whether it's a home, office or commercial space, we're here to bring your vision to life."
        image={aboutHero}
        pillars={false}
      />
    </SiteLayout>
  );
}
