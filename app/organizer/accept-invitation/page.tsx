
import { Suspense } from "react";
import Link from "next/link";
import {
  getOrganizerInvitationDetails,
} from "@/lib/organizer/accept-invitation";
import AcceptInvitationForm from "@/components/organizer/AcceptInvitationForm";

type Props = {
  searchParams: Promise<{
    token?: string;
  }>;
};

async function InvitationContent({ searchParams }: Props) {
  const { token } = await searchParams;

  const invitation = token
    ? await getOrganizerInvitationDetails(token)
    : { valid: false };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
      <div className="w-full max-w-md">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold tracking-[0.3em] text-primary">
            NIBIRU
          </p>

          <h1 className="mt-6 text-3xl font-semibold tracking-tight">
            Organizer invitation
          </h1>

          <p className="mt-3 text-sm text-muted-foreground">
            Activate your account to access the NIBIRU Organizer Portal.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-8 shadow-xl">
          {invitation.valid && token && invitation.email ? (
            <AcceptInvitationForm
              token={token}
              email={invitation.email}
            />
          ) : (
            <div className="space-y-4 text-center">
              <p className="font-semibold">Invitation unavailable</p>
              <p className="text-sm text-muted-foreground">
                This invitation is invalid, expired or has already been used.
                Please contact the platform owner for a new invitation.
              </p>
              <Link
                href="/organizer/login"
                className="inline-block text-sm font-medium text-primary underline underline-offset-4"
              >
                Go to organizer login
              </Link>
            </div>
          )}
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          NIBIRU Demo Environment · Invitation only
        </p>
      </div>
    </main>
  );
}

function InvitationLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <p className="text-sm text-muted-foreground">
        Verifying invitation...
      </p>
    </main>
  );
}

export default function AcceptInvitationPage(props: Props) {
  return (
    <Suspense fallback={<InvitationLoading />}>
      <InvitationContent {...props} />
    </Suspense>
  );
}
