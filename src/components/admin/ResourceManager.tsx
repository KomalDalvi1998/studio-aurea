import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { supabase } from "@/integrations/supabase/client";

export type FieldType = "text" | "textarea" | "number" | "checkbox" | "image" | "select" | "list";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  options?: readonly string[];
  placeholder?: string;
  required?: boolean;
  help?: string;
  full?: boolean;
};

export type Row = Record<string, unknown> & { id: string };

const inputClass =
  "h-11 w-full rounded-sm border border-input bg-card px-3 text-sm outline-none transition-colors focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/25";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function emptyValue(field: Field): unknown {
  if (field.type === "checkbox") return false;
  if (field.type === "number") return 0;
  if (field.type === "list") return [];
  return "";
}

/**
 * Reusable admin CRUD manager: list + inline create/edit form + delete,
 * driven by a field config so every content type shares one implementation.
 */
export function ResourceManager({
  table,
  fields,
  orderBy = { column: "created_at", ascending: false },
  primary,
  secondary,
  emptyLabel = "No entries yet.",
  autoSlugFrom,
}: {
  table: "blog_posts" | "projects" | "testimonials" | "team_members";
  fields: Field[];
  orderBy?: { column: string; ascending: boolean };
  primary: string;
  secondary?: string;
  emptyLabel?: string;
  autoSlugFrom?: string;
}) {
  const queryClient = useQueryClient();
  const queryKey = ["admin", table];
  const [editing, setEditing] = useState<Row | "new" | null>(null);
  const [form, setForm] = useState<Record<string, unknown>>({});

  const { data, isPending, error } = useQuery({
    queryKey,
    queryFn: async () => {
      const { data, error } = await supabase
        .from(table)
        .select("*")
        .order(orderBy.column, { ascending: orderBy.ascending });
      if (error) throw new Error(error.message);
      return (data ?? []) as Row[];
    },
  });

  const save = useMutation({
    mutationFn: async (payload: Record<string, unknown>) => {
      if (editing && editing !== "new") {
        const { error } = await supabase
          .from(table)
          .update(payload as never)
          .eq("id", editing.id);
        if (error) throw new Error(error.message);
      } else {
        const { error } = await supabase.from(table).insert(payload as never);
        if (error) throw new Error(error.message);
      }
    },
    onSuccess: () => {
      toast.success(editing === "new" ? "Entry created" : "Changes saved");
      setEditing(null);
      void queryClient.invalidateQueries({ queryKey });
    },
    onError: (err: Error) => toast.error("Could not save", { description: err.message }),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from(table).delete().eq("id", id);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => {
      toast.success("Entry deleted");
      void queryClient.invalidateQueries({ queryKey });
    },
    onError: (err: Error) => toast.error("Could not delete", { description: err.message }),
  });

  const startNew = () => {
    const next: Record<string, unknown> = {};
    for (const field of fields) next[field.name] = emptyValue(field);
    setForm(next);
    setEditing("new");
  };

  const startEdit = (row: Row) => {
    const next: Record<string, unknown> = {};
    for (const field of fields) next[field.name] = row[field.name] ?? emptyValue(field);
    setForm(next);
    setEditing(row);
  };

  const submit = () => {
    const payload: Record<string, unknown> = { ...form };
    for (const field of fields) {
      if (field.required && !String(payload[field.name] ?? "").trim()) {
        toast.error(`${field.label} is required`);
        return;
      }
      if (field.type === "number") payload[field.name] = Number(payload[field.name] ?? 0);
      if (field.type === "image" && !payload[field.name]) payload[field.name] = null;
    }
    if (autoSlugFrom && !String(payload["slug"] ?? "").trim()) {
      payload["slug"] = slugify(String(payload[autoSlugFrom] ?? ""));
    }
    save.mutate(payload);
  };

  const rows = useMemo(() => data ?? [], [data]);

  return (
    <div>
      <div className="flex justify-end">
        <Button onClick={startNew} disabled={editing === "new"}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          New entry
        </Button>
      </div>

      {editing ? (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
          className="mt-6 grid gap-5 border border-border/70 bg-cream p-6 sm:grid-cols-2"
        >
          <h2 className="font-display text-xl sm:col-span-2">
            {editing === "new" ? "Create entry" : "Edit entry"}
          </h2>

          {fields.map((field) => {
            const id = `${table}-${field.name}`;
            const value = form[field.name];
            const wrapper = field.full || field.type === "textarea" ? "sm:col-span-2" : "";

            if (field.type === "image") {
              return (
                <div key={field.name} className={wrapper}>
                  <ImageUploader
                    id={id}
                    label={field.label}
                    value={String(value ?? "")}
                    onChange={(url) => setForm((prev) => ({ ...prev, [field.name]: url }))}
                  />
                </div>
              );
            }

            if (field.type === "checkbox") {
              return (
                <div key={field.name} className={`flex items-center gap-3 ${wrapper}`}>
                  <input
                    id={id}
                    type="checkbox"
                    checked={Boolean(value)}
                    onChange={(e) => setForm((prev) => ({ ...prev, [field.name]: e.target.checked }))}
                    className="h-4 w-4 accent-[var(--gold)]"
                  />
                  <label htmlFor={id} className="text-sm">
                    {field.label}
                  </label>
                </div>
              );
            }

            return (
              <div key={field.name} className={wrapper}>
                <label htmlFor={id} className="eyebrow mb-2 block">
                  {field.label}
                  {field.required ? " *" : ""}
                </label>

                {field.type === "textarea" ? (
                  <textarea
                    id={id}
                    rows={field.name === "body" ? 12 : 4}
                    value={String(value ?? "")}
                    placeholder={field.placeholder}
                    onChange={(e) => setForm((prev) => ({ ...prev, [field.name]: e.target.value }))}
                    className="w-full rounded-sm border border-input bg-card px-3 py-2.5 text-sm outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/25"
                  />
                ) : field.type === "select" ? (
                  <select
                    id={id}
                    value={String(value ?? "")}
                    onChange={(e) => setForm((prev) => ({ ...prev, [field.name]: e.target.value }))}
                    className={inputClass}
                  >
                    <option value="">Select…</option>
                    {field.options?.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : field.type === "list" ? (
                  <textarea
                    id={id}
                    rows={3}
                    value={Array.isArray(value) ? (value as string[]).join("\n") : ""}
                    placeholder={field.placeholder}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        [field.name]: e.target.value
                          .split("\n")
                          .map((line) => line.trim())
                          .filter(Boolean),
                      }))
                    }
                    className="w-full rounded-sm border border-input bg-card px-3 py-2.5 text-sm outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/25"
                  />
                ) : (
                  <input
                    id={id}
                    type={field.type === "number" ? "number" : "text"}
                    value={String(value ?? "")}
                    placeholder={field.placeholder}
                    onChange={(e) => setForm((prev) => ({ ...prev, [field.name]: e.target.value }))}
                    className={inputClass}
                  />
                )}
                {field.help ? (
                  <p className="mt-1.5 text-xs text-muted-foreground">{field.help}</p>
                ) : null}
              </div>
            );
          })}

          <div className="flex gap-3 sm:col-span-2">
            <Button type="submit" disabled={save.isPending}>
              {save.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {save.isPending ? "Saving…" : "Save"}
            </Button>
            <Button type="button" variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
          </div>
        </form>
      ) : null}

      <div className="mt-8">
        {isPending ? (
          <p className="text-sm text-muted-foreground">Loading entries…</p>
        ) : error ? (
          <p role="alert" className="text-sm text-destructive">
            {(error as Error).message}
          </p>
        ) : rows.length === 0 ? (
          <p className="text-sm text-muted-foreground">{emptyLabel}</p>
        ) : (
          <ul className="divide-y divide-border/70 border border-border/70">
            {rows.map((row) => (
              <li key={row.id} className="flex flex-wrap items-center gap-4 bg-card p-4">
                {"cover_image" in row || "photo" in row ? (
                  <span className="h-12 w-16 shrink-0 overflow-hidden bg-cream">
                    {row["cover_image"] || row["photo"] ? (
                      <img
                        src={String(row["cover_image"] ?? row["photo"])}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </span>
                ) : null}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{String(row[primary] ?? "Untitled")}</p>
                  {secondary ? (
                    <p className="truncate text-xs text-muted-foreground">
                      {String(row[secondary] ?? "")}
                    </p>
                  ) : null}
                </div>
                {"published" in row ? (
                  <span
                    className={`text-[0.65rem] tracking-[0.18em] uppercase ${row["published"] ? "text-gold" : "text-muted-foreground"}`}
                  >
                    {row["published"] ? "Published" : "Draft"}
                  </span>
                ) : null}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => startEdit(row)}>
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      if (window.confirm("Delete this entry? This cannot be undone.")) {
                        remove.mutate(row.id);
                      }
                    }}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Delete
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
