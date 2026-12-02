
"use server";

import { createHash } from "node:crypto";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export type AcceptInvitationResult = {
  success: boolean;
  error?: string;
  requiresLogin?: boolean;
};

export async function acceptOrganizerInvitation(
    _previousState: AcceptInvitationResult,
    formData: FormData,
  ): Promise<AcceptInvitationResult> {
  const token = String(formData.get("token") ?? "").trim();
  const fullName = String(formData.get("fullName") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!/^[a-f0-9]{64}$/i.test(token)) {
    return { success: false, error: "Invalid invitation link." };
  }

  if (fullName.length < 2 || fullName.length > 100) {
    return { success: false, error: "Enter a valid full name." };
  }

  if (password.length < 8 || password.length > 128) {
    return {
      success: false,
      error: "Password must contain between 8 and 128 characters.",
    };
  }

  const tokenHash = createHash("sha256").update(token).digest("hex");
  const admin = createAdminClient();
  const supabase = await createClient();

  const { data: invitation, error: invitationError } = await admin
    .from("organizer_invitations")
    .select("id, email, role, status, expires_at")
    .eq("token_hash", tokenHash)
    .maybeSingle();

  if (
    invitationError ||
    !invitation ||
    invitation.status !== "pending" ||
    invitation.role !== "organizer" ||
    !invitation.expires_at ||
    new Date(invitation.expires_at).getTime() <= Date.now()
  ) {
    return {
      success: false,
      error: "This invitation is invalid, expired or already used.",
    };
  }

  const email = invitation.email.trim().toLowerCase();

  const {
    data: { user: currentUser },
  } = await supabase.auth.getUser();

  let userId: string;
  let createdNewUser = false;

  if (currentUser) {
    if (currentUser.email?.toLowerCase() !== email) {
      return {
        success: false,
        error: "Sign in with the email address that received this invitation.",
      };
    }

    userId = currentUser.id;
  } else {
    const { data: signInData, error: signInError } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (signInData.user && !signInError) {
      userId = signInData.user.id;
    } else {
      const { data: createData, error: createError } =
        await admin.auth.admin.createUser({
          email,
          password,
          email_confirm: true,
          user_metadata: { full_name: fullName },
        });

      if (createError || !createData.user) {
        return {
          success: false,
          error: createError?.message.toLowerCase().includes("already")
            ? "An account already exists. Sign in with that account, then reopen your invitation."
            : "Could not create your account. Check your details and try again.",
        };
      }

      userId = createData.user.id;
      createdNewUser = true;

      const { data: newSession, error: sessionError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (sessionError || !newSession.user) {
        await admin.auth.admin.deleteUser(userId);

        return {
          success: false,
          error: "Your account was created but could not be signed in. Please try again.",
        };
      }
    }
  }

  const { error: profileError } = await admin
    .from("organizer_profiles")
    .insert({
      id: userId,
      full_name: fullName,
      role: "organizer",
      is_active: true,
    });

  if (profileError) {
    if (createdNewUser) {
      await supabase.auth.signOut();
      await admin.auth.admin.deleteUser(userId);
    }

    return {
      success: false,
      error: "Could not activate organizer access for this account.",
    };
  }

  const acceptedAt = new Date().toISOString();

  const { data: accepted, error: acceptError } = await admin
    .from("organizer_invitations")
    .update({
      status: "accepted",
      accepted_at: acceptedAt,
    })
    .eq("id", invitation.id)
    .eq("status", "pending")
    .eq("token_hash", tokenHash)
    .gt("expires_at", acceptedAt)
    .select("id")
    .maybeSingle();

  if (acceptError || !accepted) {
    await admin
      .from("organizer_profiles")
      .delete()
      .eq("id", userId);

    if (createdNewUser) {
      await supabase.auth.signOut();
      await admin.auth.admin.deleteUser(userId);
    }

    return {
      success: false,
      error: "The invitation could not be accepted. Please try again.",
    };
  }

  return { success: true };
}


export type OrganizerInvitationDetails = {
    valid: boolean;
    email?: string;
  };
  
  export async function getOrganizerInvitationDetails(
    token: string,
  ): Promise<OrganizerInvitationDetails> {
    if (!/^[a-f0-9]{64}$/i.test(token)) {
      return { valid: false };
    }
  
    const tokenHash = createHash("sha256").update(token).digest("hex");
    const admin = createAdminClient();
  
    const { data, error } = await admin
      .from("organizer_invitations")
      .select("email, role, status, expires_at")
      .eq("token_hash", tokenHash)
      .maybeSingle();
  
    if (
      error ||
      !data ||
      data.role !== "organizer" ||
      data.status !== "pending" ||
      !data.expires_at ||
      new Date(data.expires_at).getTime() <= Date.now()
    ) {
      return { valid: false };
    }
  
    return {
      valid: true,
      email: data.email,
    };
  }
  