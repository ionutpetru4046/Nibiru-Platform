
"use client";

import { useState } from "react";
import { createOrganizerInvitation } from "@/lib/organizer/invitation-actions";
import { Button } from "@/components/ui/button";

export default function InvitationsManager() {
  const [email, setEmail] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState("");
  const [invitationLink, setInvitationLink] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsPending(true);
    setError("");
    setInvitationLink("");
    setCopied(false);

    const formData = new FormData();
    formData.set("email", email);

    try {
      const result = await createOrganizerInvitation(formData);

      if (!result.success || !result.token) {
        setError(result.error || "Could not create invitation.");
        return;
      }

      const link = `${window.location.origin}/organizer/accept-invitation?token=${result.token}`;

      setInvitationLink(link);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsPending(false);
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(invitationLink);
      setCopied(true);
    } catch {
      setError("Could not copy the invitation link. Please copy it manually.");
    }
  }

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h2 className="text-xl font-semibold">Invite an organizer</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Organizer access is invitation-only. Generate a private link for
          the person you want to add to the platform.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="invite-email" className="text-sm font-medium">
              Organizer email address
            </label>

            <input
              id="invite-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              maxLength={254}
              placeholder="organizer@example.com"
              className="h-12 w-full rounded-lg border border-border bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
            >
              {error}
            </p>
          )}

          <Button
            type="submit"
            disabled={isPending}
            className="h-12 w-full font-semibold sm:w-auto"
          >
            {isPending ? "Generating invitation..." : "Generate invitation"}
          </Button>
        </form>
      </div>

      {invitationLink && (
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="mb-4">
            <p className="font-semibold text-primary">
              Invitation generated
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Send this private link to {email}. It expires in 24 hours and
              can only be used once.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              readOnly
              value={invitationLink}
              className="h-12 min-w-0 flex-1 rounded-lg border border-border bg-background px-3 text-xs"
            />

            <Button
              type="button"
              onClick={handleCopy}
              className="h-12"
            >
              {copied ? "Copied" : "Copy link"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
