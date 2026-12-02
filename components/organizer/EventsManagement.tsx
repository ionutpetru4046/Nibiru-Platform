
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  CalendarDays,
  MapPin,
  Ticket,
  MoreHorizontal,
  ArrowUpRight,
} from "lucide-react";
import { getOrganizerEventsFromSupabase } from "@/lib/organizer/event-actions";
import type { OrganizerEvent } from "@/lib/organizer/event-store";

type EventStatus =
  | "All"
  | "On sale"
  | "Selling fast"
  | "Coming soon"
  | "Draft";

const filters: EventStatus[] = [
  "All",
  "On sale",
  "Selling fast",
  "Coming soon",
  "Draft",
];

export default function EventsManagement() {
  const [events, setEvents] = useState<OrganizerEvent[]>([]);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<EventStatus>("All");
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let isMounted = true;
  
    async function loadEvents() {
      try {
        const data = await getOrganizerEventsFromSupabase();
  
        if (isMounted) {
          setEvents(data);
          setLoadError("");
        }
      } catch (error) {
        console.error("[NIBIRU] Events loading error:", error);
  
        if (isMounted) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Could not load events."
          );
        }
      } finally {
        if (isMounted) {
          setIsLoaded(true);
        }
      }
    }
  
    loadEvents();
  
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch =
        event.name.toLowerCase().includes(search.toLowerCase()) ||
        event.location.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        activeFilter === "All" || event.status === activeFilter;

      return matchesSearch && matchesStatus;
    });
  }, [events, search, activeFilter]);

  const totalTickets = events.reduce(
    (total, event) => total + event.sold,
    0,
  );

  const totalCapacity = events.reduce(
    (total, event) => total + event.capacity,
    0,
  );

  return (
    <div className="space-y-8">
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">
            Manage your event portfolio
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Events
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Create, monitor and manage your events from one place.
          </p>
        </div>

        <Link
          href="/organizer/events/new"
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
        >
          <Plus size={17} />
          Create event
        </Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Total events</p>
          <p className="mt-3 text-3xl font-semibold">
            {isLoaded ? events.length : "—"}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Tickets sold</p>
          <p className="mt-3 text-3xl font-semibold">
            {isLoaded ? totalTickets.toLocaleString() : "—"}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Total capacity</p>
          <p className="mt-3 text-3xl font-semibold">
            {isLoaded ? totalCapacity.toLocaleString() : "—"}
          </p>
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="space-y-5 border-b border-border p-5">
          <div className="relative max-w-md">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search events or locations..."
              className="h-11 w-full rounded-lg border border-border bg-background pl-10 pr-4 text-sm outline-none transition focus:border-primary"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-lg px-4 py-2 text-xs font-medium transition ${
                  activeFilter === filter
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-border">
          {!isLoaded ? (
             <p className="p-12 text-center text-sm text-muted-foreground">
             Loading events...
           </p>
         ) : loadError ? (
           <p className="p-12 text-center text-sm text-red-500">
             {loadError}
           </p>
          ) : filteredEvents.length > 0 ? (
            filteredEvents.map((event) => {
              const percentage =
                event.capacity > 0
                  ? Math.min(
                      100,
                      Math.round((event.sold / event.capacity) * 100),
                    )
                  : 0;

              return (
                <article
                  key={event.id}
                  className="p-5 transition hover:bg-secondary/30"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h2 className="font-semibold">{event.name}</h2>

                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <CalendarDays size={14} />
                          {event.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={14} />
                          {event.location}
                        </span>
                      </div>
                    </div>

                    <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-primary">
                      {event.status}
                    </span>
                  </div>

                  <div className="mt-6 grid gap-5 sm:grid-cols-3">
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Tickets sold
                      </p>
                      <p className="mt-1 font-semibold">
                        {event.sold.toLocaleString()} /{" "}
                        {event.capacity.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground">
                        Revenue
                      </p>
                      <p className="mt-1 font-semibold">{event.revenue}</p>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">
                          Capacity
                        </span>
                        <span className="font-medium">{percentage}%</span>
                      </div>

                      <div className="mt-3 h-2 overflow-hidden rounded-full bg-secondary">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex justify-end">
                    <Link
                      href={`/organizer/events/${event.id}`}
                      className="flex items-center gap-2 text-xs font-medium text-muted-foreground transition hover:text-primary"
                    >
                      Manage event
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="p-12 text-center">
              <Ticket
                size={30}
                className="mx-auto text-muted-foreground"
              />
              <p className="mt-4 font-medium">No events found</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try another search or change the selected filter.
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border px-5 py-4">
          <p className="text-xs text-muted-foreground">
            Showing {filteredEvents.length} of {events.length} events
          </p>
          <MoreHorizontal size={18} className="text-muted-foreground" />
        </div>
      </section>
    </div>
  );
}
