
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import InvitationsManager from "@/components/organizer/InvitationsManager";

export default async function OrganizerInvitationsPage() {
  const session = await getSession();

  if (!session) {
    redirect("/organizer/login");
  }

  if (session.role !== "owner") {
    redirect("/organizer");
  }

  return (
    <section className="space-y-8">
      <div>
        <p className="text-sm font-medium text-primary">
          PLATFORM ADMINISTRATION
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Organizer invitations
        </h1>

        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          Manage access to the NIBIRU Organizer Portal. Only the platform
          owner can invite new organizers.
        </p>
      </div>

      <InvitationsManager />
    </section>
  );
}
