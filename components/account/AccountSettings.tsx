
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Mail,
  Save,
  UserRound,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import AccountNavigation from "@/components/account/AccountNavigation";

export default function AccountSettings() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const [isLoaded, setIsLoaded] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        const supabase = createClient();

        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

        if (authError || !user) {
          throw new Error("Your session has expired. Please log in again.");
        }

        const { data: profile, error: profileError } = await supabase
          .from("attendee_profiles")
          .select("full_name")
          .eq("id", user.id)
          .maybeSingle();

        if (profileError) {
          throw profileError;
        }

        if (!active) return;

        setName(
          profile?.full_name ??
            user.user_metadata?.full_name ??
            user.email?.split("@")[0] ??
            ""
        );

        setEmail(user.email ?? "");
      } catch (error) {
        console.error("Account profile loading failed:", error);

        if (active) {
          setError(
            "Unable to load your profile. Please refresh the page and try again."
          );
        }
      } finally {
        if (active) {
          setIsLoaded(true);
        }
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSaved(false);

    const normalizedName = name.trim();

    if (normalizedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    setIsSaving(true);

    try {
      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw new Error("Your session has expired. Please log in again.");
      }

      const { data, error: updateError } = await supabase
        .from("attendee_profiles")
        .update({
          full_name: normalizedName,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id)
        .select("id")
        .maybeSingle();

      if (updateError) {
        throw updateError;
      }

      if (!data) {
        throw new Error(
          "Your profile could not be updated. Please contact support."
        );
      }

      setName(normalizedName);
      setSaved(true);
    } catch (error) {
      console.error("Account profile update failed:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Unable to save your profile. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#111111] px-5 py-10 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/account"
          className="mb-10 inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#d8ff43]"
        >
          <ArrowLeft size={16} />
          Back to account
        </Link>

        <AccountNavigation />

        <div className="mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#d8ff43]">
            Participant account
          </p>

          <h1 className="text-4xl font-black tracking-tight md:text-5xl">
            Account settings<span className="text-[#d8ff43]">.</span>
          </h1>

          <p className="mt-3 text-sm text-white/45">
            Manage your personal information.
          </p>
        </div>

        <section className="max-w-2xl rounded-2xl border border-white/[0.08] bg-[#1b1b1b] p-6 md:p-8">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d8ff43]/10">
              <UserRound className="text-[#d8ff43]" size={21} />
            </div>

            <div>
              <h2 className="font-bold">Personal information</h2>
              <p className="mt-1 text-xs text-white/40">
                Your participant profile.
              </p>
            </div>
          </div>

          {!isLoaded ? (
            <p className="text-sm text-white/40">
              Loading profile...
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="account-name"
                  className="mb-2 block text-sm font-medium text-white/70"
                >
                  Full name
                </label>

                <div className="relative">
                  <UserRound
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                  />

                  <input
                    id="account-name"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      setSaved(false);
                      setError("");
                    }}
                    placeholder="Your full name"
                    autoComplete="name"
                    disabled={isSaving}
                    className="w-full rounded-xl border border-white/10 bg-[#111111] py-4 pl-11 pr-4 text-sm outline-none transition placeholder:text-white/25 focus:border-[#d8ff43]/60 disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="account-email"
                  className="mb-2 block text-sm font-medium text-white/70"
                >
                  Email address
                </label>

                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                  />

                  <input
                    id="account-email"
                    type="email"
                    value={email}
                    readOnly
                    disabled
                    className="w-full cursor-not-allowed rounded-xl border border-white/10 bg-[#111111] py-4 pl-11 pr-4 text-sm text-white/50 outline-none"
                  />
                </div>

                <p className="mt-2 text-xs text-white/35">
                  Your email is managed by your NIBIRU login account.
                </p>
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm text-red-400"
                >
                  {error}
                </p>
              )}

              {saved && (
                <p
                  role="status"
                  className="flex items-center gap-2 text-sm text-[#d8ff43]"
                >
                  <CheckCircle2 size={16} />
                  Profile updated successfully.
                </p>
              )}

              <button
                type="submit"
                disabled={isSaving || !name.trim()}
                className="inline-flex items-center gap-2 rounded-xl bg-[#d8ff43] px-6 py-3.5 text-sm font-bold text-black transition hover:bg-[#c8ef35] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={16} />
                {isSaving ? "Saving..." : "Save changes"}
              </button>
            </form>
          )}
        </section>

        <p className="mt-8 text-xs text-white/30">
          Your participant profile is stored securely in your NIBIRU account.
        </p>
      </div>
    </main>
  );
}
