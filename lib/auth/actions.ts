
"use server";

import { redirect } from "next/navigation";
import { createSession, deleteSession } from "@/lib/auth/session";

export type LoginState = {
  error?: string;
};

export async function login(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  const demoEmail = process.env.NIBIRU_DEMO_EMAIL?.trim().toLowerCase();
  const demoPassword = process.env.NIBIRU_DEMO_PASSWORD;

  if (!demoEmail || !demoPassword) {
    return { error: "Demo authentication is not configured." };
  }

  if (email !== demoEmail || password !== demoPassword) {
    return { error: "Invalid email or password." };
  }

  await createSession();

  redirect("/organizer");
}

export async function logout() {
  await deleteSession();
  redirect("/organizer/login");
}
