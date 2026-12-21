import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin/AdminShell";
import { ResourceManager, type Field } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/_authenticated/admin/team")({
  head: () => ({
    meta: [
      { title: "Team Members — Studio Aurea Dashboard" },
      { name: "description", content: "Manage the Studio Aurea team profiles shown on the About page." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminTeam,
});

const fields: Field[] = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "role", label: "Role", type: "text" },
  { name: "sort_order", label: "Sort order", type: "number" },
  { name: "photo", label: "Photo", type: "image", full: true },
  { name: "bio", label: "Short bio", type: "textarea" },
  { name: "published", label: "Published", type: "checkbox", full: true },
];

function AdminTeam() {
  return (
    <AdminShell title="Team" description="Manage the people shown on your About page.">
      <ResourceManager
        table="team_members"
        fields={fields}
        orderBy={{ column: "sort_order", ascending: true }}
        primary="name"
        secondary="role"
        emptyLabel="No team members yet."
      />
    </AdminShell>
  );
}
