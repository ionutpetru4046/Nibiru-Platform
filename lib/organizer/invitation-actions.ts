
"use server";

import { randomBytes, createHash } from "node:crypto";
import { getSession } from "@/lib/auth/session";
import { createAdminClient } from "@/lib/supabase/admin";

export type InvitationResult = {
  success: boolean;
  error?: string;
  token?: string;
  email?: string;
};

export async function createOrganizerInvitation(
  formData: FormData,
): Promise<InvitationResult> {
  const session = await getSession();

  if (!session || session.role !== "owner") {
    return {
      success: false,
      error: "Only the platform owner can invite organizers.",
    };
  }

  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    email.length > 254 ||
    !emailPattern.test(email)
  ) {
    return {
      success: false,
      error: "Please enter a valid email address.",
    };
  }

  const admin = createAdminClient();

  const { data: existing, error: lookupError } = await admin
    .from("organizer_invitations")
    .select("id, status, expires_at")
    .eq("email", email)
    .maybeSingle();

  if (lookupError) {
    return {
      success: false,
      error: "Could not check existing invitations.",
    };
  }

  if (existing?.status === "accepted") {
    return {
      success: false,
      error: "This email already has an accepted invitation.",
    };
  }

  if (
    existing?.status === "pending" &&
    existing.expires_at &&
    new Date(existing.expires_at).getTime() > Date.now()
  ) {
    return {
      success: false,
      error: "An active invitation already exists for this email.",
    };
  }

  const token = randomBytes(32).toString("hex");

  const tokenHash = createHash("sha256")
    .update(token)
    .digest("hex");

  const expiresAt = new Date(
    Date.now() + 24 * 60 * 60 * 1000,
  ).toISOString();

  const invitationData = {
    email,
    role: "organizer",
    invited_by: session.userId,
    status: "pending",
    token_hash: tokenHash,
    expires_at: expiresAt,
    accepted_at: null,
  };

  const { error: saveError } = existing
    ? await admin
        .from("organizer_invitations")
        .update(invitationData)
        .eq("id", existing.id)
    : await admin
        .from("organizer_invitations")
        .insert(invitationData);

  if (saveError) {
    return {
      success: false,
      error: "Could not create the invitation.",
    };
  }

  return {
    success: true,
    token,
    email,
  };
}
