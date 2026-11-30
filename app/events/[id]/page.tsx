
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, CalendarDays, Ticket } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import TicketSelector from "@/components/events/TicketSelector";
import { events } from "@/data/events";

type EventDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return events.map((event) => ({
    id: event.id,
  }));
}

async function EventDetailsContent({
  params,
}: EventDetailsPageProps) {
  const { id } = await params;
  const event = events.find((item) => item.id === id);

  if (!event) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#111111] text-[#f5f5f0]">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 pb-20 pt-10">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#d8ff43]"
        >
          <ArrowLeft size={16} />
          Back to discover
        </Link>

        <div
          className="relative flex min-h-[360px] items-end overflow-hidden rounded-3xl bg-cover bg-center p-8 md:min-h-[480px] md:p-12"
          style={{ backgroundImage: `url("${event.image}")` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />

          <div className="relative z-10 max-w-3xl">
            <span className="rounded-full bg-[#d8ff43] px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
              {event.category}
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-6xl">
              {event.title}
            </h1>

            <p className="mt-4 text-white/70">
              {event.venue} · {event.location}
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_400px]">
          <div>
            <h2 className="text-2xl font-semibold">About this event</h2>

            <p className="mt-4 max-w-2xl leading-8 text-white/60">
              Experience {event.title}, an unforgettable{" "}
              {event.category.toLowerCase()} event bringing people together
              through music, culture and live experiences. Discover the
              atmosphere, connect with the community and be part of the event.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#1b1b1b] p-5">
                <CalendarDays className="mb-4 text-[#d8ff43]" size={22} />
                <p className="text-sm text-white/40">Date</p>
                <p className="mt-1 font-medium">{event.date}</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#1b1b1b] p-5">
                <MapPin className="mb-4 text-[#d8ff43]" size={22} />
                <p className="text-sm text-white/40">Location</p>
                <p className="mt-1 font-medium">{event.location}</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#1b1b1b] p-5">
                <Ticket className="mb-4 text-[#d8ff43]" size={22} />
                <p className="text-sm text-white/40">Ticket price from</p>
                <p className="mt-1 font-medium">€{event.price.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div>
            <div className="sticky top-24">
              <TicketSelector event={event} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function EventDetailsFallback() {
  return (
    <main className="min-h-screen bg-[#111111] px-6 pt-10 text-[#f5f5f0]">
      <div className="mx-auto max-w-7xl animate-nibiru">
        <div className="h-5 w-36 rounded bg-white/10" />
        <div className="mt-8 h-[360px] rounded-3xl bg-white/10 md:h-[480px]" />
        <div className="mt-10 h-8 w-64 rounded bg-white/10" />
      </div>
    </main>
  );
}

export default function EventDetailsPage(props: EventDetailsPageProps) {
  return (
    <Suspense fallback={<EventDetailsFallback />}>
      <EventDetailsContent {...props} />
    </Suspense>
  );
}
