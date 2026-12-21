import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AdminShell } from "@/components/admin/AdminShell";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => ({
    meta: [
      { title: "Studio Dashboard — Studio Aurea" },
      { name: "description", content: "Manage Studio Aurea content, projects and client enquiries." },
      { property: "og:title", content: "Studio Dashboard — Studio Aurea" },
      { property: "og:description", content: "Private content dashboard for the Studio Aurea team." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminOverview,
});

const tiles = [
  { table: "blog_posts", label: "Blog Posts", to: "/admin/blog" },
  { table: "projects", label: "Portfolio Projects", to: "/admin/projects" },
  { table: "testimonials", label: "Testimonials", to: "/admin/testimonials" },
  { table: "team_members", label: "Team Members", to: "/admin/team" },
  { table: "consultation_requests", label: "Consultations", to: "/admin/consultations" },
  { table: "contact_messages", label: "Messages", to: "/admin/messages" },
  { table: "newsletter_subscribers", label: "Subscribers", to: "/admin" },
] as const;

function AdminOverview() {
  const { data } = useQuery({
    queryKey: ["admin", "counts"],
    queryFn: async () => {
      const entries = await Promise.all(
        tiles.map(async (tile) => {
          const { count } = await supabase.from(tile.table).select("id", { count: "exact", head: true });
          return [tile.table, count ?? 0] as const;
        }),
      );
      return Object.fromEntries(entries) as Record<string, number>;
    },
  });

  return (
    <AdminShell title="Overview" description="A snapshot of your website content and enquiries.">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((tile) => (
          <li key={tile.table}>
            <Link
              to={tile.to}
              className="block border border-border/70 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold"
            >
              <p className="eyebrow">{tile.label}</p>
              <p className="mt-4 font-display text-4xl">{data?.[tile.table] ?? "—"}</p>
            </Link>
          </li>
        ))}
      </ul>
    </AdminShell>
  );
}
