import LoginForm from "@/components/organizer/LoginForm";

export default function OrganizerLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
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

        <p className="mt-8 text-center text-xs text-muted-foreground">
          NIBIRU Demo Environment · Organizer access only
        </p>
      </div>
    </main>
  );
}