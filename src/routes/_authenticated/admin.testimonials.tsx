import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin/AdminShell";
import { ResourceManager, type Field } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/_authenticated/admin/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials — Studio Aurea Dashboard" },
      { name: "description", content: "Update the client testimonials shown across the website." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminTestimonials,
});

const fields: Field[] = [
  { name: "name", label: "Client name", type: "text", required: true },
  { name: "role", label: "Role / project", type: "text" },
  { name: "rating", label: "Rating (1–5)", type: "number" },
  { name: "sort_order", label: "Sort order", type: "number" },
  { name: "photo", label: "Client photo", type: "image", full: true },
  { name: "quote", label: "Quote", type: "textarea" },
  { name: "published", label: "Published", type: "checkbox", full: true },
];

function AdminTestimonials() {
  return (
    <AdminShell title="Testimonials" description="Add and update client testimonials.">
      <ResourceManager
        table="testimonials"
        fields={fields}
        orderBy={{ column: "sort_order", ascending: true }}
        primary="name"
        secondary="role"
        emptyLabel="No testimonials yet."
      />
    </AdminShell>
  );
}
