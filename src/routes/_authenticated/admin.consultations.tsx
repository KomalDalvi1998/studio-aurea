import { createFileRoute } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin/AdminShell";
import { LeadsTable } from "@/components/admin/LeadsTable";

export const Route = createFileRoute("/_authenticated/admin/consultations")({
  head: () => ({
    meta: [
      { title: "Consultation Requests — Studio Aurea Dashboard" },
      { name: "description", content: "Review and track incoming consultation booking requests." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminConsultations,
});

function AdminConsultations() {
  return (
    <AdminShell
      title="Consultation Requests"
      description="Every booking request from the Book Consultation page."
    >
      <LeadsTable
        table="consultation_requests"
        extra={[
          { key: "location", label: "Location" },
          { key: "preferred_date", label: "Preferred date" },
          { key: "preferred_time", label: "Preferred time" },
        ]}
      />
    </AdminShell>
  );
}
