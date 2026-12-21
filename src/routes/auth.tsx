import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Loader2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Monogram } from "@/components/site/StudioIcon";
import { supabase } from "@/integrations/supabase/client";
import { studio } from "@/lib/site-data";

export const Route = createFileRoute("/auth")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Studio Sign In — Studio Aurea Admin" },
      {
        name: "description",
        content: "Sign in to the Studio Aurea content dashboard to manage projects, journal posts and enquiries.",
      },
      { property: "og:title", content: "Studio Sign In — Studio Aurea" },
      { property: "og:description", content: "Private dashboard access for the Studio Aurea team." },
      { property: "og:type", content: "website" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

const credentials = z.object({
  email: z.string().trim().email({ message: "Enter a valid email address" }).max(255),
  password: z.string().min(8, { message: "Password must be at least 8 characters" }).max(72),
});

const inputClass =
  "h-12 w-full rounded-sm border border-input bg-card px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/30";

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/admin" });
      else setChecking(false);
    });
  }, [navigate]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const parsed = credentials.safeParse({ email: data["email"], password: data["password"] });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Invalid credentials");
      return;
    }

    setLoading(true);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword(parsed.data);
        if (error) throw error;
        toast.success("Welcome back");
        navigate({ to: "/admin" });
      } else {
        const { error } = await supabase.auth.signUp({
          ...parsed.data,
          options: { emailRedirectTo: `${window.location.origin}/admin` },
        });
        if (error) throw error;
        toast.success("Account created", {
          description: "Check your inbox to confirm your email, then sign in.",
        });
        setMode("signin");
      }
    } catch (error) {
      toast.error(mode === "signin" ? "Sign in failed" : "Sign up failed", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <main className="grid min-h-dvh place-items-center bg-cream">
        <Loader2 className="h-6 w-6 animate-spin text-gold" aria-label="Loading" />
      </main>
    );
  }

  return (
    <main className="grid min-h-dvh place-items-center bg-cream px-4 py-16">
      <div className="w-full max-w-sm border border-border/70 bg-card p-8 shadow-soft">
        <div className="flex items-center gap-3">
          <Monogram className="h-9 w-9 text-gold" />
          <span>
            <span className="block font-display text-lg tracking-[0.14em] uppercase">
              {studio.name}
            </span>
            <span className="mt-1 block text-[0.55rem] tracking-[0.28em] text-gold uppercase">
              Studio Dashboard
            </span>
          </span>
        </div>

        <h1 className="mt-8 font-display text-2xl">
          {mode === "signin" ? "Sign in to your dashboard" : "Create your admin account"}
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          Dashboard access is limited to Studio Aurea team members with an admin role.
        </p>

        <form onSubmit={onSubmit} className="mt-7 grid gap-4" noValidate>
          <div>
            <label htmlFor="email" className="eyebrow mb-2 block">
              Email
            </label>
            <input id="email" name="email" type="email" autoComplete="email" className={inputClass} />
          </div>
          <div>
            <label htmlFor="password" className="eyebrow mb-2 block">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              className={inputClass}
            />
          </div>
          <Button type="submit" size="lg" disabled={loading}>
            {loading ? (
              <>
                Please wait
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              </>
            ) : (
              <>
                {mode === "signin" ? "Sign In" : "Sign Up"}
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </>
            )}
          </Button>
        </form>

        <button
          type="button"
          onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
          className="mt-6 text-xs text-muted-foreground transition-colors hover:text-gold"
        >
          {mode === "signin"
            ? "Need an account? Sign up"
            : "Already have an account? Sign in"}
        </button>
      </div>
    </main>
  );
}
