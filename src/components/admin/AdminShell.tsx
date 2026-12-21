import { Link, useNavigate } from "@tanstack/react-router";
import {
  CalendarClock,
  Inbox,
  Images,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Newspaper,
  Users,
} from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Monogram } from "@/components/site/StudioIcon";
import { supabase } from "@/integrations/supabase/client";

const adminNav: { to: string; label: string; Icon: typeof LayoutDashboard; exact?: boolean }[] = [
  { to: "/admin", label: "Overview", Icon: LayoutDashboard, exact: true },
  { to: "/admin/blog", label: "Blog Posts", Icon: Newspaper },
  { to: "/admin/projects", label: "Portfolio", Icon: Images },
  { to: "/admin/testimonials", label: "Testimonials", Icon: MessageSquareQuote },
  { to: "/admin/team", label: "Team", Icon: Users },
  { to: "/admin/consultations", label: "Consultations", Icon: CalendarClock },
  { to: "/admin/messages", label: "Messages", Icon: Inbox },
];

/** Gate + chrome for every admin screen. Verifies the admin role server-side via RLS. */
export function AdminShell({
  title,
  description,
  children,
  actions,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  const navigate = useNavigate();
  const [status, setStatus] = useState<"checking" | "allowed" | "denied">("checking");
  const [email, setEmail] = useState("");

  useEffect(() => {
    let active = true;
    (async () => {
      const { data: userData } = await supabase.auth.getUser();
      if (!active) return;
      setEmail(userData.user?.email ?? "");
      const { data, error } = await supabase.rpc("has_role", {
        _user_id: userData.user?.id ?? "",
        _role: "admin",
      });
      if (!active) return;
      setStatus(!error && data === true ? "allowed" : "denied");
    })();
    return () => {
      active = false;
    };
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate({ to: "/auth" });
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background lg:flex-row">
      <aside className="border-b border-border bg-cream lg:w-64 lg:shrink-0 lg:border-r lg:border-b-0">
        <div className="flex items-center gap-3 p-6">
          <Monogram className="h-8 w-8 text-gold" />
          <span className="font-display text-base tracking-[0.14em] uppercase">Studio Admin</span>
        </div>
        <nav aria-label="Admin sections" className="px-3 pb-4">
          <ul className="grid gap-1 lg:block">
            {adminNav.map(({ to, label, Icon, exact }) => (
              <li key={to}>
                <Link
                  to={to as "/admin"}
                  activeOptions={{ exact: Boolean(exact) }}
                  className="flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-foreground/75 transition-colors hover:bg-gold-soft/50 hover:text-foreground [&.active]:bg-gold-soft/70 [&.active]:text-foreground"
                >
                  <Icon className="h-4 w-4 text-gold" strokeWidth={1.5} aria-hidden="true" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t border-border/70 p-4">
          <p className="truncate text-xs text-muted-foreground">{email}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={signOut}>
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Sign out
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/">View site</Link>
            </Button>
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-6 lg:p-10">
        {status === "checking" ? (
          <p className="text-sm text-muted-foreground">Checking your access…</p>
        ) : status === "denied" ? (
          <div className="max-w-md border border-border/70 bg-cream p-8">
            <h1 className="font-display text-2xl">Admin access required</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              This account is signed in but doesn't have the admin role. Ask the studio owner to grant
              admin access to <span className="text-foreground">{email}</span>.
            </p>
            <Button variant="outline" className="mt-6" onClick={signOut}>
              Sign out
            </Button>
          </div>
        ) : (
          <>
            <header className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl">{title}</h1>
                {description ? (
                  <p className="mt-2 text-sm text-muted-foreground">{description}</p>
                ) : null}
              </div>
              {actions}
            </header>
            <div className="mt-8">{children}</div>
          </>
        )}
      </main>
    </div>
  );
}
