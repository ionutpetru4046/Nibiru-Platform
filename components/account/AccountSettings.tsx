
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
import {
  getAttendeeTickets,
  type AttendeeTicket,
} from "@/lib/organizer/attendee-store";
import AccountNavigation from "@/components/account/AccountNavigation";

const PROFILE_KEY = "nibiru-attendee-profile";

type AttendeeProfile = {
  name: string;
  email: string;
};

export default function AccountSettings() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const tickets: AttendeeTicket[] = getAttendeeTickets();

    let storedProfile: AttendeeProfile | null = null;

    try {
      const stored = localStorage.getItem(PROFILE_KEY);
      storedProfile = stored ? JSON.parse(stored) : null;
    } catch {
      storedProfile = null;
    }

    setName(
      storedProfile?.name ?? tickets[0]?.attendeeName ?? ""
    );
    setEmail(
      storedProfile?.email ?? tickets[0]?.attendeeEmail ?? ""
    );
    setIsLoaded(true);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSaved(false);

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    const profile: AttendeeProfile = {
      name: normalizedName,
      email: normalizedEmail,
    };

    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));

    setName(normalizedName);
    setEmail(normalizedEmail);
    setSaved(true);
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
                    }}
                    placeholder="Your full name"
                    autoComplete="name"
                    className="w-full rounded-xl border border-white/10 bg-[#111111] py-4 pl-11 pr-4 text-sm outline-none transition placeholder:text-white/25 focus:border-[#d8ff43]/60"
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
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setSaved(false);
                    }}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="w-full rounded-xl border border-white/10 bg-[#111111] py-4 pl-11 pr-4 text-sm outline-none transition placeholder:text-white/25 focus:border-[#d8ff43]/60"
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="text-sm text-red-400">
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
                className="inline-flex items-center gap-2 rounded-xl bg-[#d8ff43] px-6 py-3.5 text-sm font-bold text-black transition hover:bg-[#c8ef35]"
              >
                <Save size={16} />
                Save changes
              </button>
            </form>
          )}
        </section>

        <p className="mt-8 text-xs text-white/30">
          Demo profile · Changes are stored locally in this browser.
          Email changes do not update previously issued tickets.
        </p>
      </div>
    </main>
  );
}
