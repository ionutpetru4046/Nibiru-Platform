
import Link from "next/link";
import LoginForm from "@/components/organizer/LoginForm";

export default function OrganizerLoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center bg-background px-6 py-12">
      <Link
        href="/"
        className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
      >
        ← Back to Homepage
      </Link>

      <div className="w-full max-w-md">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold tracking-[0.3em] text-primary">
            NIBIRU
          </p>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight">
            Organizer portal
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Sign in to manage your events and ticket sales.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-8 shadow-xl">
          <LoginForm />
        </div>

        <div className="mt-6 rounded-2xl border border-primary/30 bg-card p-6">
          <h2 className="text-lg font-semibold">
            Organizer Demo Account
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            For testing purposes only
          </p>

          <div className="mt-4 space-y-3 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="font-medium break-all">
                demo@nibiru-platform.com
              </p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground">Password</p>
              <p className="font-medium">
                DemoPassword123!
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            Log in at Organizer Portal to explore the Organizer Dashboard.
          </p>
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          NIBIRU Demo Environment · Organizer access only
        </p>
      </div>
    </main>
  );
}
