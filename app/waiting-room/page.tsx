
import { Suspense } from "react";
import Link from "next/link";

import { events } from "@/data/events";
import WaitingRoom from "@/components/events/WaitingRoom";

type WaitingRoomPageProps = {
  searchParams: Promise<{
    event?: string;
    quantity?: string;
  }>;
};

function WaitingRoomLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#111111] px-6 text-[#f5f5f0]">
      <p className="text-sm text-white/50">
        Preparing your waiting room...
      </p>
    </main>
  );
}

async function WaitingRoomContent({
  searchParams,
}: WaitingRoomPageProps) {
  const { event: eventId, quantity: quantityParam } =
    await searchParams;

  const event = events.find((item) => item.id === eventId);
  const quantity = Number(quantityParam);

  if (
    !event ||
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > 6
  ) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#111111] px-6 text-[#f5f5f0]">
        <div className="text-center">
          <h1 className="text-3xl font-bold">
            Invalid waiting room
          </h1>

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

  return (
    <WaitingRoom
      eventId={event.id}
      eventTitle={event.title}
      quantity={quantity}
    />
  );
}

export default function WaitingRoomPage({
  searchParams,
}: WaitingRoomPageProps) {
  return (
    <Suspense fallback={<WaitingRoomLoading />}>
      <WaitingRoomContent searchParams={searchParams} />
    </Suspense>
  );
}
