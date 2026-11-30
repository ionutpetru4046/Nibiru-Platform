
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import OrganizerShell from "@/components/organizer/OrganizerShell";

async function OrganizerGuard({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getSession();

  if (!session) {
    redirect("/organizer/login");
  }

  return (
    <OrganizerShell email={session.email}>
      {children}
    </OrganizerShell>
  );
}

export default function OrganizerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-background">
          <p className="text-sm text-muted-foreground">
            Loading organizer workspace...
          </p>
        </main>
      }
    >
      <OrganizerGuard>{children}</OrganizerGuard>
    </Suspense>
  );
}
