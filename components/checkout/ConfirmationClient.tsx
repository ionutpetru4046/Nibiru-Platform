
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Mail,
} from "lucide-react";

import DigitalTicket, {
  type TicketOrder,
} from "@/components/checkout/DigitalTicket";

type ConfirmationClientProps = {
  orderId: string;
};

export default function ConfirmationClient({
  orderId,
}: ConfirmationClientProps) {
  const [order, setOrder] = useState<TicketOrder | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedOrder = sessionStorage.getItem(
        `nibiru-order-${orderId}`
      );

      if (storedOrder) {
        const parsedOrder = JSON.parse(storedOrder) as TicketOrder;

        if (parsedOrder.orderId === orderId) {
          setOrder(parsedOrder);
        }
      }
    } catch {
      setOrder(null);
    } finally {
      setIsLoading(false);
    }
  }, [orderId]);

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#111111] text-white">
        <p className="text-white/50">Loading your tickets...</p>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#111111] px-6 text-white">
        <div className="max-w-md text-center">
          <h1 className="text-3xl font-bold">Order not found</h1>
          <p className="mt-4 text-white/50">
            This order is not available in this browser session.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex rounded-full bg-[#d8ff43] px-6 py-3 font-semibold text-black"
          >
            Discover events
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#111111] px-6 py-12 text-[#f5f5f0]">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#d8ff43]"
        >
          <ArrowLeft size={16} />
          Back to events
        </Link>

        <section className="mt-10 rounded-3xl border border-[#d8ff43]/20 bg-[#1b1b1b] p-8 text-center md:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#d8ff43]/10">
            <CheckCircle2 className="text-[#d8ff43]" size={34} />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#d8ff43]">
            Order confirmed
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            You are going!
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-white/50">
            Your demo order has been completed successfully.
            Your digital tickets are ready below.
          </p>

          <div className="mt-8 inline-block rounded-xl bg-black/30 px-6 py-4">
            <p className="text-xs text-white/40">Order reference</p>
            <p className="mt-1 font-mono text-lg font-semibold">
              {order.orderId}
            </p>
          </div>
        </section>

        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#1b1b1b] p-5">
            <p className="text-sm text-white/40">Attendee</p>
            <p className="mt-2 font-semibold">{order.attendeeName}</p>
            <p className="mt-1 text-sm text-white/50">
              {order.attendeeEmail}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#1b1b1b] p-5">
            <p className="text-sm text-white/40">Order total</p>
            <p className="mt-2 text-2xl font-bold text-[#d8ff43]">
              €{order.total.toFixed(2)}
            </p>
            <p className="mt-1 text-sm text-white/50">
              {order.quantity} ticket(s)
            </p>
          </div>
        </section>

        <DigitalTicket order={order} />

        <div className="mt-8 flex flex-col items-center justify-center gap-4 text-center">
          <p className="flex items-center gap-2 text-sm text-white/40">
            <Mail size={16} />
            Confirmation displayed in this demo session.
          </p>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-[#d8ff43] px-6 py-3 font-semibold text-black transition hover:bg-[#c8ef35]"
          >
            <Download size={17} />
            Print tickets
          </button>

          <p className="text-xs text-white/30">
            Demo only — no real payment or admission validation.
          </p>
        </div>
      </div>
    </main>
  );
}
