import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin/AdminShell";
import { LeadsTable } from "@/components/admin/LeadsTable";

export const Route = createFileRoute("/_authenticated/admin/messages")({
  head: () => ({
    meta: [
      { title: "Contact Messages — Studio Aurea Dashboard" },
      { name: "description", content: "Read messages submitted through the Studio Aurea contact form." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminMessages,
});

function AdminMessages() {
  return (
    <AdminShell title="Contact Messages" description="Messages sent from the contact form.">
      <LeadsTable table="contact_messages" />
    </AdminShell>
  );
}
