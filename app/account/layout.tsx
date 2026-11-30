
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";

async function AccountGuard({
  children,
}: {
  children: React.ReactNode;
}) {

  await connection();

  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  return <>{children}</>;
}

function AccountLoading() {
  return (
    <main className="min-h-screen bg-[#111111] px-5 py-10 text-white">
      <div className="mx-auto max-w-7xl animate-pulse">
        <div className="h-8 w-48 rounded-lg bg-white/10" />
        <div className="mt-10 h-40 rounded-2xl bg-white/5" />
      </div>
    </main>
  );
}

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<AccountLoading />}>
      <AccountGuard>{children}</AccountGuard>
    </Suspense>
  );
}
