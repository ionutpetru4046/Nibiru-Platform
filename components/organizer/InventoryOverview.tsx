
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Ticket } from "lucide-react";

import {
  getOrganizerEvents,
  type OrganizerEvent,
} from "@/lib/organizer/event-store";

export default function InventoryOverview() {
  const [events, setEvents] = useState<OrganizerEvent[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  

  useEffect(() => {
    function refreshEvents() {
      const updatedEvents = getOrganizerEvents();
  
      console.log("[NIBIRU] Inventory refresh triggered");
      console.log(
        "[NIBIRU] Nibiru sold:",
        updatedEvents.find((event) => event.id === "nibiru-summer")?.sold,
      );
  
      setEvents(updatedEvents);
      setIsLoaded(true);
    }
  
    function handleStorage(event: StorageEvent) {
      if (event.key === "nibiru-organizer-events") {
        console.log("[NIBIRU] Storage event received:", event.key);
        refreshEvents();
      }
    }
  
    function handleVisibilityChange() {
      if (document.visibilityState === "visible") {
        refreshEvents();
      }
    }
  
    console.log("[NIBIRU] Inventory component mounted");
  
    refreshEvents();
  
    window.addEventListener("nibiru-organizer-events-updated", refreshEvents);
    window.addEventListener("storage", handleStorage);
    window.addEventListener("focus", refreshEvents);
    window.addEventListener("pageshow", refreshEvents);
  
    document.addEventListener("visibilitychange", handleVisibilityChange);
  
    return () => {
      window.removeEventListener("nibiru-organizer-events-updated", refreshEvents);
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("focus", refreshEvents);
      window.removeEventListener("pageshow", refreshEvents);
  
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);
  


  const totalCapacity = events.reduce(
    (total, event) => total + event.capacity,
    0
  );

  const totalSold = events.reduce(
    (total, event) => total + event.sold,
    0
  );

  const totalAvailable = Math.max(totalCapacity - totalSold, 0);

  return (
    <div className="space-y-8">
      <section>
        <p className="text-sm text-muted-foreground">
          Ticket operations
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Inventory
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Monitor ticket capacity and manage ticket types across your events.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Total capacity</p>
          <p className="mt-3 text-3xl font-semibold">
            {isLoaded ? totalCapacity.toLocaleString() : "—"}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Tickets sold</p>
          <p className="mt-3 text-3xl font-semibold">
            {isLoaded ? totalSold.toLocaleString() : "—"}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Available tickets</p>
          <p className="mt-3 text-3xl font-semibold text-primary">
            {isLoaded ? totalAvailable.toLocaleString() : "—"}
          </p>
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="border-b border-border p-5">
          <h2 className="font-semibold">Event inventory</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Select an event to manage its ticket types and capacity.
          </p>
        </div>

        {!isLoaded ? (
          <p className="p-10 text-center text-sm text-muted-foreground">
            Loading inventory...
          </p>
        ) : events.length === 0 ? (
          <div className="p-12 text-center">
            <Ticket
              size={30}
              className="mx-auto text-muted-foreground"
            />
            <p className="mt-4 font-medium">No events available</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Create an event before managing its inventory.
            </p>
            <Link
              href="/organizer/events/new"
              className="mt-5 inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              Create event
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {events.map((event) => {
              const available = Math.max(
                event.capacity - event.sold,
                0
              );

              const percentage =
                event.capacity > 0
                  ? Math.min(
                      100,
                      Math.round((event.sold / event.capacity) * 100)
                    )
                  : 0;

              return (
                <article
                  key={event.id}
                  className="flex flex-col gap-5 p-5 transition hover:bg-secondary/30 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold">{event.name}</h3>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {event.date} · {event.location}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-5 text-sm">
                      <span>
                        <span className="text-muted-foreground">Sold: </span>
                        {event.sold.toLocaleString()}
                      </span>

                      <span>
                        <span className="text-muted-foreground">Available: </span>
                        {available.toLocaleString()}
                      </span>

                      <span>
                        <span className="text-muted-foreground">Types: </span>
                        {event.ticketTypes.length}
                      </span>
                    </div>

                    <div className="mt-4 h-2 max-w-md overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {percentage}% capacity sold
                    </p>
                  </div>

                  <Link
                    href={`/organizer/events/${event.id}/inventory`}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                  >
                    Manage inventory
                    <ArrowUpRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
