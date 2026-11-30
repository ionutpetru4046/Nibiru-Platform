
import { Suspense } from "react";

import ConfirmationClient from "@/components/checkout/ConfirmationClient";

type ConfirmationPageProps = {
  params: Promise<{
    orderId: string;
  }>;
};

async function ConfirmationContent({
  params,
}: ConfirmationPageProps) {
  const { orderId } = await params;

  return <ConfirmationClient orderId={orderId} />;
}

export default function ConfirmationPage({
  params,
}: ConfirmationPageProps) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#111111] text-white">
          <p className="text-white/50">
            Loading your confirmation...
          </p>
        </main>
      }
    >
      <ConfirmationContent params={params} />
    </Suspense>
  );
}
