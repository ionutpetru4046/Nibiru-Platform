
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, Ticket } from "lucide-react";

import { events } from "@/data/events";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import CheckoutAccessGuard from "@/components/checkout/CheckoutAccessGuard";

type CheckoutPageProps = {
  searchParams: Promise<{
    event?: string;
    quantity?: string;
  }>;
};

function CheckoutLoading() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <p className="text-white/50">Preparing your checkout...</p>
    </div>
  );
}

async function CheckoutContent({
  searchParams,
}: CheckoutPageProps) {
  const { event: eventId, quantity: quantityParam } =
    await searchParams;

  const event = events.find((item) => item.id === eventId);
  const parsedQuantity = Number(quantityParam);

  // Validate event and quantity before accessing event properties.
  if (
    !event ||
    !Number.isInteger(parsedQuantity) ||
    parsedQuantity < 1 ||
    parsedQuantity > 6
  ) {
    return (
      <main className="min-h-screen bg-[#111111] px-6 py-20 text-[#f5f5f0]">
        <div className="mx-auto max-w-xl text-center">
          <h1 className="text-3xl font-bold">Invalid checkout</h1>
          <p className="mt-4 text-white/50">
            The event or ticket quantity is invalid.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex rounded-full bg-[#d8ff43] px-6 py-3 font-semibold text-black"
          >
            Back to events
          </Link>
        </div>
      </main>
    );
  }

  // At this point, event and parsedQuantity are valid.
  const total = event.price * parsedQuantity;

  return (
    <CheckoutAccessGuard
      eventId={event.id}
      quantity={parsedQuantity}
    >
      <main className="min-h-screen bg-[#111111] text-[#f5f5f0]">
        <div className="mx-auto max-w-5xl px-6 py-10">
          <Link
            href={`/events/${event.id}`}
            className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#d8ff43]"
          >
            <ArrowLeft size={16} />
            Back to event
          </Link>

          <div className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d8ff43]">
              Secure checkout
            </p>
            <h1 className="mt-3 text-4xl font-bold">
              Complete your order
            </h1>
            <p className="mt-3 text-white/50">
              You are one step away from your next experience.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
            <section className="rounded-2xl border border-white/10 bg-[#1b1b1b] p-6 md:p-8">
              <h2 className="text-xl font-semibold">
                Attendee information
              </h2>

              <CheckoutForm
                eventId={event.id}
                eventTitle={event.title}
                quantity={parsedQuantity}
                total={total}
              />
            </section>

            <aside className="h-fit rounded-2xl border border-white/10 bg-[#1b1b1b] p-6">
              <div className="flex items-center gap-2 text-[#d8ff43]">
                <Ticket size={20} />
                <h2 className="font-semibold text-white">
                  Order summary
                </h2>
              </div>

              <h3 className="mt-6 text-lg font-semibold">
                {event.title}
              </h3>
              <p className="mt-2 text-sm text-white/50">
                {event.date} · {event.venue}
              </p>
              <p className="mt-1 text-sm text-white/50">
                {event.location}
              </p>

              <div className="my-6 border-t border-white/10" />

              <div className="flex justify-between text-sm text-white/60">
                <span>General admission × {parsedQuantity}</span>
                <span>€{event.price.toFixed(2)}</span>
              </div>

              <div className="mt-4 flex justify-between text-sm text-white/60">
                <span>Quantity</span>
                <span>{parsedQuantity}</span>
              </div>

              <div className="my-6 border-t border-white/10" />

              <div className="flex items-center justify-between">
                <span className="text-white/60">Total</span>
                <span className="text-2xl font-bold text-[#d8ff43]">
                  €{total.toFixed(2)}
                </span>
              </div>

              <p className="mt-4 text-xs leading-5 text-white/35">
                Demo environment. No real payment will be processed.
              </p>
            </aside>
          </div>
        </div>
      </main>
    </CheckoutAccessGuard>
  );
}

export default function CheckoutPage(props: CheckoutPageProps) {
  return (
    <Suspense fallback={<CheckoutLoading />}>
      <CheckoutContent searchParams={props.searchParams} />
    </Suspense>
  );
}
