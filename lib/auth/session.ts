import "server-only";

import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export type OrganizerSession = {
  userId: string;
  email: string;
  role: "owner" | "organizer";
};

export async function getSession(): Promise<OrganizerSession | null> {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user || !user.email) {
    return null;
  }

  const { data: profile, error: profileError } = await supabase
    .from("organizer_profiles")
    .select("id, role, is_active")
    .eq("id", user.id)
    .maybeSingle();

  if (
    profileError ||
    !profile ||
    !profile.is_active ||
    (profile.role !== "owner" && profile.role !== "organizer")
  ) {
    return null;
  }

  return {
    userId: user.id,
    email: user.email,
    role: profile.role,
  };
}

export async function deleteSession(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();

  // Remove the legacy JWT cookie if it exists.
  const cookieStore = await cookies();
  cookieStore.set("nibiru_organizer_session", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}
