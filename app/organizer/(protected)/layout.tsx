import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import OrganizerShell from "@/components/organizer/OrganizerShell";
import { connection } from "next/server";

async function OrganizerGuard({
  children,
}: {
  children: React.ReactNode;
}) {

  await connection();
  
  const session = await getSession();

  if (!session) {
    redirect("/organizer/login");
  }

  return (
    <OrganizerShell email={session.email} role={session.role}>
      {children}
    </OrganizerShell>
  );
}

function OrganizerLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <p className="text-sm text-muted-foreground">
        Loading organizer workspace...
      </p>
    </main>
  );
}

export default function OrganizerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<OrganizerLoading />}>
      <OrganizerGuard>{children}</OrganizerGuard>
    </Suspense>
  );
}
