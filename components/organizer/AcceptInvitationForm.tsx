
"use client";

import { useActionState } from "react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  acceptOrganizerInvitation,
  type AcceptInvitationResult,
} from "@/lib/organizer/accept-invitation";
import { Button } from "@/components/ui/button";

type Props = {
  token: string;
  email: string;
};

const initialState: AcceptInvitationResult = {
  success: false,
};

export default function AcceptInvitationForm({ token, email }: Props) {
  const router = useRouter();

  const [state, formAction, isPending] = useActionState(
    acceptOrganizerInvitation,
    initialState,
  );

  useEffect(() => {
    if (state.success) {
      router.replace("/organizer");
      router.refresh();
    }
  }, [state.success, router]);

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="token" value={token} />

      <div className="space-y-2">
        <label className="text-sm font-medium">Invitation email</label>
        <input
          type="email"
          value={email}
          readOnly
          className="h-12 w-full rounded-lg border border-border bg-muted px-4 text-sm text-muted-foreground"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="fullName" className="text-sm font-medium">
          Full name
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          minLength={2}
          maxLength={100}
          placeholder="Your full name"
          className="h-12 w-full rounded-lg border border-border bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="password" className="text-sm font-medium">
          Account password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          maxLength={128}
          placeholder="At least 8 characters"
          className="h-12 w-full rounded-lg border border-border bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {state.error && (
        <p
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {state.error}
        </p>
      )}

      <Button
        type="submit"
        disabled={isPending}
        className="h-12 w-full font-semibold"
      >
        {isPending ? "Activating account..." : "Accept invitation"}
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        Your invitation is private and can only be used once.
      </p>
    </form>
  );
}
