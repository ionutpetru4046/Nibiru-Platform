
"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { hasCheckoutAccess } from "@/lib/organizer/checkout-access";

type CheckoutAccessGuardProps = {
  eventId: string;
  quantity: number;
  children: ReactNode;
};

export default function CheckoutAccessGuard({
  eventId,
  quantity,
  children,
}: CheckoutAccessGuardProps) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const hasAccess = hasCheckoutAccess(eventId, quantity);

    if (!hasAccess) {
      router.replace(
        `/waiting-room?event=${encodeURIComponent(eventId)}&quantity=${quantity}`,
      );
      return;
    }

    setAuthorized(true);
  }, [eventId, quantity, router]);

  if (!authorized) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#111111] px-6 text-[#f5f5f0]">
        <p className="text-sm text-white/50">
          Verifying checkout access...
        </p>
      </main>
    );
  }

  return <>{children}</>;
}
