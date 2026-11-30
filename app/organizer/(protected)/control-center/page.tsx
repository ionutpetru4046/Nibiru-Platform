"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Activity, ArrowUpRight, Radio, Ticket, Users } from "lucide-react";
import {
  getOrganizerEvents,
  type OrganizerEvent,
} from "@/lib/organizer/event-store";
import {
  getQueueSessions,
  type QueueSession,
} from "@/lib/organizer/queue-store";
import BotTrafficSimulation from "@/components/organizer/BotTrafficSimulation";

export default function ControlCenterPage() {
  const [events, setEvents] = useState<OrganizerEvent[]>([]);

  const [queueSessions, setQueueSessions] = useState<QueueSession[]>([]);

  useEffect(() => {
    const refreshQueue = () => {
      setQueueSessions(getQueueSessions());
    };

    refreshQueue();

    window.addEventListener("nibiru-queue-updated", refreshQueue);
    window.addEventListener("storage", refreshQueue);

    return () => {
      window.removeEventListener("nibiru-queue-updated", refreshQueue);
      window.removeEventListener("storage", refreshQueue);
    };
  }, []);

  useEffect(() => {
    setEvents(getOrganizerEvents());
  }, []);

  const activeEvents = events.filter(
    (event) => event.status === "On sale" || event.status === "Selling fast",
  );

  const totalSold = activeEvents.reduce(
    (total, event) => total + event.sold,
    0,
  );

  const totalCapacity = activeEvents.reduce(
    (total, event) => total + event.capacity,
    0,
  );

  const totalRemaining = Math.max(0, totalCapacity - totalSold);

  const waitingSessions = queueSessions.filter(
    (session) => session.status === "waiting",
  );

  const grantedSessions = queueSessions.filter(
    (session) => session.status === "access-granted",
  );

  const totalVisitors = queueSessions.length;

  const averageQueuePosition =
    waitingSessions.length > 0
      ? Math.round(
          waitingSessions.reduce(
            (total, session) => total + session.position,
            0,
          ) / waitingSessions.length,
        )
      : 0;

  const stats = [
    {
      label: "Active events",
      value: String(activeEvents.length),
      description: "Events currently on sale",
      icon: Radio,
    },
    {
      label: "People in queue",
      value: String(waitingSessions.length),
      description: "Waiting for ticket access",
      icon: Users,
    },
    {
      label: "Checkout access",
      value: String(grantedSessions.length),
      description: "Visitors granted access",
      icon: Activity,
    },
    {
      label: "Tickets remaining",
      value: totalRemaining.toLocaleString(),
      description: "Across active events",
      icon: Ticket,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 text-primary">
          <Radio size={18} />
          <span className="text-xs font-semibold uppercase tracking-[0.18em]">
            NIBIRU On-sale Control
          </span>
        </div>

        <h1 className="mt-3 text-3xl font-bold tracking-tight">
          Control Center
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Monitor event traffic, waiting rooms and ticket availability.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <Icon size={18} className="text-primary" />
              </div>

              <p className="mt-4 text-3xl font-bold tabular-nums">
                {stat.value}
              </p>

              <p className="mt-2 text-xs text-muted-foreground">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Live event monitoring</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Current inventory and sales status for active events.
          </p>
        </div>

        {activeEvents.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <p className="font-medium">No active events</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Publish an event to start monitoring its sales.
            </p>
            <Link
              href="/organizer/events"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              Manage events
              <ArrowUpRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {activeEvents.map((event) => {
              const remaining = Math.max(0, event.capacity - event.sold);

              const percentage =
                event.capacity > 0
                  ? Math.min(
                      100,
                      Math.round((event.sold / event.capacity) * 100),
                    )
                  : 0;

              return (
                <div
                  key={event.id}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold">{event.name}</h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {event.date} · {event.location}
                      </p>
                    </div>

                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      {event.status}
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-3">
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Tickets sold
                      </p>
                      <p className="mt-1 font-semibold tabular-nums">
                        {event.sold.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground">Remaining</p>
                      <p className="mt-1 font-semibold tabular-nums">
                        {remaining.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground">Capacity</p>
                      <p className="mt-1 font-semibold tabular-nums">
                        {event.capacity.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="mb-2 flex justify-between text-xs text-muted-foreground">
                      <span>Inventory sold</span>
                      <span>{percentage}%</span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-5 flex justify-end">
                    <Link
                      href={`/organizer/events/${event.id}/inventory`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                    >
                      Manage inventory
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Waiting room activity</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Visitors currently waiting or granted checkout access.
          </p>
        </div>

        {queueSessions.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground">
              No visitors in the waiting room yet.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border text-muted-foreground">
                <tr>
                  <th className="p-4 font-medium">Event</th>
                  <th className="p-4 font-medium">Position</th>
                  <th className="p-4 font-medium">Tickets</th>
                  <th className="p-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {queueSessions.map((session) => (
                  <tr
                    key={session.id}
                    className="border-b border-border last:border-0"
                  >
                    <td className="p-4 font-medium">{session.eventTitle}</td>
                    <td className="p-4 tabular-nums">
                      {session.position === 0 ? "—" : `#${session.position}`}
                    </td>
                    <td className="p-4">{session.quantity}</td>
                    <td className="p-4">
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        {session.status === "waiting"
                          ? "Waiting"
                          : "Access granted"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Queue performance</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Live overview of waiting room activity.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Total visitors",
              value: totalVisitors,
              description: "Recorded queue sessions",
            },
            {
              label: "Currently waiting",
              value: waitingSessions.length,
              description: "Visitors awaiting access",
            },
            {
              label: "Average position",
              value:
                averageQueuePosition === 0 ? "—" : `#${averageQueuePosition}`,
              description: "Average waiting position",
            },
            {
              label: "Access granted",
              value: grantedSessions.length,
              description: "Visitors allowed to checkout",
            },
          ].map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <p className="text-sm text-muted-foreground">{metric.label}</p>

              <p className="mt-4 text-3xl font-bold tabular-nums">
                {metric.value}
              </p>

              <p className="mt-2 text-xs text-muted-foreground">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
      </section>
      <BotTrafficSimulation />
    </div>
  );
}
