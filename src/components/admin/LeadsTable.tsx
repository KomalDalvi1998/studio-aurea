import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const statuses = ["new", "contacted", "scheduled", "closed"] as const;

type Lead = Record<string, unknown> & { id: string; status: string; created_at: string };

/** Read + status management for consultation requests and contact messages. */
export function LeadsTable({
  table,
  extra = [],
}: {
  table: "consultation_requests" | "contact_messages";
  extra?: { key: string; label: string }[];
}) {
  const queryClient = useQueryClient();
  const queryKey = ["admin", table];

  const { data, isPending, error } = useQuery({
    queryKey,
    queryFn: async () => {
      const { data, error } = await supabase
        .from(table)
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw new Error(error.message);
      return (data ?? []) as Lead[];
    },
  });

  const setStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await supabase.from(table).update({ status }).eq("id", id);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => {
      toast.success("Status updated");
      void queryClient.invalidateQueries({ queryKey });
    },
    onError: (err: Error) => toast.error("Could not update", { description: err.message }),
  });

  if (isPending) return <p className="text-sm text-muted-foreground">Loading enquiries…</p>;
  if (error)
    return (
      <p role="alert" className="text-sm text-destructive">
        {(error as Error).message}
      </p>
    );
  if (!data || data.length === 0)
    return <p className="text-sm text-muted-foreground">No enquiries yet.</p>;

  return (
    <ul className="grid gap-4">
      {data.map((lead) => (
        <li key={lead.id} className="border border-border/70 bg-card p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="font-display text-lg">{String(lead["name"] ?? "")}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                <a href={`mailto:${String(lead["email"])}`} className="hover:text-gold">
                  {String(lead["email"] ?? "")}
                </a>
                {" · "}
                <a href={`tel:${String(lead["phone"] ?? "")}`} className="hover:text-gold">
                  {String(lead["phone"] ?? "")}
                </a>
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground">
                {new Date(lead.created_at).toLocaleDateString()}
              </span>
              <label className="sr-only" htmlFor={`status-${lead.id}`}>
                Status
              </label>
              <select
                id={`status-${lead.id}`}
                value={lead.status}
                onChange={(e) => setStatus.mutate({ id: lead.id, status: e.target.value })}
                className="h-9 rounded-sm border border-input bg-card px-2 text-xs outline-none focus-visible:border-gold"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <dl className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
            {[
              { key: "project_type", label: "Project type" },
              { key: "budget", label: "Budget" },
              ...extra,
            ].map((item) => (
              <div key={item.key}>
                <dt className="eyebrow">{item.label}</dt>
                <dd className="mt-1">{String(lead[item.key] ?? "—") || "—"}</dd>
              </div>
            ))}
          </dl>

          {lead["message"] ? (
            <p className="mt-4 border-t border-border/60 pt-4 text-sm leading-relaxed text-muted-foreground">
              {String(lead["message"])}
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
