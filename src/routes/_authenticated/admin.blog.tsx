import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin/AdminShell";
import { ResourceManager, type Field } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/_authenticated/admin/blog")({
  head: () => ({
    meta: [
      { title: "Blog Posts — Studio Aurea Dashboard" },
      { name: "description", content: "Create, edit and delete Studio Aurea journal posts." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminBlog,
});

const fields: Field[] = [
  { name: "title", label: "Title", type: "text", required: true },
  { name: "slug", label: "Slug", type: "text", help: "Left blank, we generate it from the title." },
  { name: "category", label: "Category", type: "text" },
  { name: "author", label: "Author", type: "text" },
  { name: "read_time", label: "Read time", type: "text", placeholder: "6 min read" },
  { name: "published_at", label: "Publish date", type: "text", placeholder: "2024-06-12" },
  { name: "cover_image", label: "Cover image", type: "image", full: true },
  { name: "excerpt", label: "Excerpt", type: "textarea" },
  { name: "body", label: "Body", type: "textarea" },
  { name: "published", label: "Published", type: "checkbox", full: true },
];

function AdminBlog() {
  return (
    <AdminShell title="Blog Posts" description="Write, update and remove journal articles.">
      <ResourceManager
        table="blog_posts"
        fields={fields}
        primary="title"
        secondary="category"
        autoSlugFrom="title"
        emptyLabel="No blog posts yet — create your first article."
      />
    </AdminShell>
  );
}
