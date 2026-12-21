import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin/AdminShell";
import { ResourceManager, type Field } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/_authenticated/admin/projects")({
  head: () => ({
    meta: [
      { title: "Portfolio Projects — Studio Aurea Dashboard" },
      { name: "description", content: "Add, edit and delete Studio Aurea portfolio projects." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminProjects,
});

const fields: Field[] = [
  { name: "title", label: "Title", type: "text", required: true },
  { name: "slug", label: "Slug", type: "text", help: "Left blank, we generate it from the title." },
  {
    name: "category",
    label: "Category",
    type: "select",
    options: ["Residential", "Commercial", "Hospitality", "Renovation"],
  },
  { name: "location", label: "Location", type: "text" },
  { name: "area", label: "Area", type: "text", placeholder: "2600 sq.ft." },
  { name: "year", label: "Year", type: "text", placeholder: "2024" },
  { name: "sort_order", label: "Sort order", type: "number" },
  { name: "cover_image", label: "Cover image", type: "image", full: true },
  { name: "summary", label: "Summary", type: "textarea" },
  { name: "brief", label: "Client brief", type: "textarea" },
  { name: "challenge", label: "Challenge", type: "textarea" },
  { name: "solution", label: "Solution", type: "textarea" },
  { name: "gallery", label: "Gallery URLs", type: "list", placeholder: "One image URL per line" },
  { name: "materials", label: "Materials", type: "list", placeholder: "One material per line" },
  { name: "published", label: "Published", type: "checkbox", full: true },
];

function AdminProjects() {
  return (
    <AdminShell title="Portfolio" description="Manage the projects shown in your portfolio.">
      <ResourceManager
        table="projects"
        fields={fields}
        orderBy={{ column: "sort_order", ascending: true }}
        primary="title"
        secondary="location"
        autoSlugFrom="title"
        emptyLabel="No projects yet — add your first project."
      />
    </AdminShell>
  );
}
