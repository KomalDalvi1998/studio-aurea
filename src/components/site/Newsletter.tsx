import { useState, type FormEvent } from "react";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { emailSchema, subscribeToNewsletter } from "@/lib/forms";
import { cn } from "@/lib/utils";

export function NewsletterForm({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message ?? "Enter a valid email address";
      setError(message);
      toast.error(message);
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const { alreadySubscribed } = await subscribeToNewsletter(parsed.data);
      toast.success(alreadySubscribed ? "You're already on the list" : "You're subscribed", {
        description: "Design ideas and studio updates are on their way.",
      });
      setEmail("");
    } catch {
      toast.error("Subscription failed", {
        description: "Something went wrong. Please try again in a moment.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className={cn("w-full", className)} noValidate>
      <div className="flex w-full">
        <label htmlFor={`newsletter-${tone}`} className="sr-only">
          Email address
        </label>
        <input
          id={`newsletter-${tone}`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `newsletter-${tone}-error` : undefined}
          className={cn(
            "h-11 w-full min-w-0 rounded-none px-4 text-sm outline-none transition-colors placeholder:text-current/50 focus-visible:ring-2 focus-visible:ring-gold",
            tone === "dark"
              ? "bg-ink-foreground/8 text-ink-foreground ring-1 ring-ink-foreground/15"
              : "bg-card text-foreground ring-1 ring-border",
          )}
        />
        <button
          type="submit"
          disabled={loading}
          aria-label="Subscribe to the newsletter"
          className="grid h-11 w-12 shrink-0 place-items-center bg-gold text-accent-foreground transition-all duration-300 hover:bg-gold/90 disabled:opacity-70"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          )}
        </button>
      </div>
      {error ? (
        <p
          id={`newsletter-${tone}-error`}
          role="alert"
          className={cn("mt-2 text-xs", tone === "dark" ? "text-gold" : "text-destructive")}
        >
          {error}
        </p>
      ) : null}
    </form>
  );
}
