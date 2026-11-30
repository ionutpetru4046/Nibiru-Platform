
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (normalizedName.length > 100) {
      setError("Your name must be under 100 characters.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setIsLoading(true);

    try {
      const supabase = createClient();

      const { data, error: signupError } = await supabase.auth.signUp({
        email: normalizedEmail,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/confirm?next=/account`,
          data: {
            full_name: normalizedName,
            role: "attendee",
          },
        },
      });

      if (signupError) {
        setError(signupError.message);
        return;
      }

      if (data.session) {
        router.replace("/account");
        router.refresh();
        return;
      }

      setSuccess(
        "Your account has been created. Please check your email to confirm your address before logging in."
      );
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#181818] py-4 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#d8ff43]/60";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#111111] px-5 py-12 text-white">
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#d8ff43]/[0.06] blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#d8ff43]/[0.04] blur-[120px]" />

      <div className="relative w-full max-w-[460px]">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm text-white/45 transition hover:text-[#d8ff43]"
        >
          <ArrowLeft size={16} />
          Back to NIBIRU
        </Link>

        <div className="mb-9">
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-[#d8ff43]">
            Join the experience
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Create your account
          </h1>

          <p className="mt-3 text-sm leading-6 text-white/45">
            Discover events, keep your tickets together and never miss a moment.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-white/[0.08] bg-[#171717] p-6 shadow-2xl sm:p-8"
        >
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-xs font-semibold text-white/70"
            >
              Full name
            </label>

            <div className="relative">
              <UserRound
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                size={18}
              />

              <input
                id="name"
                type="text"
                autoComplete="name"
                required
                maxLength={100}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your full name"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-xs font-semibold text-white/70"
            >
              Email address
            </label>

            <div className="relative">
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                size={18}
              />

              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-xs font-semibold text-white/70"
            >
              Password
            </label>

            <div className="relative">
              <LockKeyhole
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                size={18}
              />

              <input
                id="password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 8 characters"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-xs font-semibold text-white/70"
            >
              Confirm password
            </label>

            <div className="relative">
              <LockKeyhole
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                size={18}
              />

              <input
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Repeat your password"
                className={inputClass}
              />
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400"
            >
              {error}
            </p>
          )}

          {success && (
            <p
              role="status"
              className="rounded-xl border border-[#d8ff43]/20 bg-[#d8ff43]/[0.08] px-4 py-3 text-sm leading-6 text-[#d8ff43]"
            >
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#d8ff43] px-6 py-4 text-sm font-black text-black transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Creating account..." : "Create account"}
            {!isLoading && <ArrowUpRight size={17} />}
          </button>

          <p className="text-center text-xs leading-5 text-white/30">
            Secure attendee registration powered by Supabase.
          </p>
        </form>

        <p className="mt-7 text-center text-sm text-white/45">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-bold text-[#d8ff43] transition hover:text-white"
          >
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}
