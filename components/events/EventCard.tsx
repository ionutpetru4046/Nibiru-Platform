
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Event } from "@/data/events";

type EventCardProps = {
  event: Event;
};

export default function EventCard({ event }: EventCardProps) {
  return (
    <article className="group min-w-0 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1a1a1a] transition duration-300 hover:-translate-y-1 hover:border-[#d8ff43]/40">
      <a href={`/events/${event.id}`} className="block">
        <div
          className="relative aspect-[4/3] overflow-hidden bg-cover bg-center transition duration-500 group-hover:scale-[1.02]"
          style={{ backgroundImage: `url("${event.image}")` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

          <div className="absolute left-4 top-4">
            <span className="rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
              {event.category}
            </span>
          </div>

          <div className="absolute bottom-4 left-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#d8ff43]">
              {event.date}
            </span>
          </div>

          <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#d8ff43] text-black transition group-hover:rotate-45">
            <ArrowUpRight size={19} />
          </div>
        </div>

        <div className="space-y-4 p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-xl font-bold tracking-tight text-white transition group-hover:text-[#d8ff43]">
              {event.title}
            </h3>
            <span className="shrink-0 text-sm font-bold text-white">
              €{event.price}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-white/45">
            <MapPin size={15} />
            <span>{event.location}</span>
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.08] pt-4">
            <span
              className={`text-xs font-semibold ${
                event.status === "Selling fast"
                  ? "text-[#d8ff43]"
                  : event.status === "Coming soon"
                    ? "text-orange-300"
                    : "text-white/50"
              }`}
            >
              {event.status}
            </span>

            <span className="text-xs font-medium text-white/40">
              {event.venue}
            </span>
          </div>
        </div>
      </a>
    </article>
  );
}
