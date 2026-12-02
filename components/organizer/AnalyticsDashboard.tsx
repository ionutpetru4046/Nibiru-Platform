"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  Ticket,
  Wallet,
  Users,
  CheckCircle2,
  CalendarDays,
} from "lucide-react";

import { getOrganizerEventsFromSupabase } from "@/lib/organizer/event-actions";
import { getOrganizerAnalyticsTickets } from "@/lib/organizer/analytics-actions";
import type { OrganizerEvent } from "@/lib/organizer/event-store";
import type { AnalyticsTicket } from "@/lib/organizer/analytics-actions";

export default function AnalyticsDashboard() {
  const [events, setEvents] = useState<OrganizerEvent[]>([]);
  const [tickets, setTickets] = useState<AnalyticsTicket[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadAnalytics() {
      try {
        const [loadedEvents, loadedTickets] = await Promise.all([
          getOrganizerEventsFromSupabase(),
          getOrganizerAnalyticsTickets(),
        ]);

        if (!isMounted) return;

        setEvents(loadedEvents);
        setTickets(loadedTickets);
      } catch (error) {
        console.error("Failed to load analytics:", error);

        if (isMounted) {
          setLoadError("Unable to load analytics data. Please try again.");
        }
      } finally {
        if (isMounted) {
          setIsLoaded(true);
        }
      }
    }

    loadAnalytics();

    return () => {
      isMounted = false;
    };
  }, []);

  
  const analytics = useMemo(() => {
    const orders = new Map<string, AnalyticsTicket>();

    tickets.forEach((ticket) => {
      if (!orders.has(ticket.order_id)) {
        orders.set(ticket.order_id, ticket);
      }
    });

    const revenue = Array.from(orders.values()).reduce(
      (total, order) => total + order.total,
      0,
    );

    const ticketsSold = tickets.length;
    const checkedIn = tickets.filter((ticket) => ticket.checked_in).length;

    const totalCapacity = events.reduce(
      (total, event) => total + event.capacity,
      0,
    );

    const seededSales = events.reduce(
      (total, event) => total + event.sold,
      0,
    );

    const recordedSalesByEvent = new Map<string, number>();
    const revenueByEvent = new Map<string, number>();

    tickets.forEach((ticket) => {
      recordedSalesByEvent.set(
        ticket.event_id,
        (recordedSalesByEvent.get(ticket.event_id) ?? 0) + 1,
      );
    });

    orders.forEach((order) => {
      revenueByEvent.set(
        order.event_id,
        (revenueByEvent.get(order.event_id) ?? 0) + order.total,
      );
    });

    return {
      revenue,
      ticketsSold,
      checkedIn,
      notCheckedIn: ticketsSold - checkedIn,
      checkInRate:
        ticketsSold > 0
          ? Math.round((checkedIn / ticketsSold) * 100)
          : 0,
      totalCapacity,
      seededSales,
      availableCapacity: Math.max(
        0,
        totalCapacity - seededSales - ticketsSold,
      ),
      eventPerformance: events.map((event) => ({
        ...event,
        recordedTickets: recordedSalesByEvent.get(event.id) ?? 0,
        recordedRevenue: revenueByEvent.get(event.id) ?? 0,
      })),
    };
  }, [events, tickets]);


  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IE", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 2,
    }).format(amount);

  const stats = [
    {
      label: "Recorded revenue",
      value: formatCurrency(analytics.revenue),
      description: "From recorded demo orders",
      icon: Wallet,
    },
    {
      label: "Tickets sold",
      value: analytics.ticketsSold.toLocaleString("en-IE"),
      description: "Recorded attendee tickets",
      icon: Ticket,
    },
    {
      label: "Check-in rate",
      value: `${analytics.checkInRate}%`,
      description: `${analytics.checkedIn} checked in`,
      icon: CheckCircle2,
    },
    {
      label: "Available capacity",
      value: analytics.availableCapacity.toLocaleString("en-IE"),
      description: `Across ${events.length} events`,
      icon: Users,
    },
  ];

  if (!isLoaded) {
    return (
      <div className="p-8 text-sm text-muted-foreground">
        Loading analytics...
      </div>
    );
  }
  
  if (loadError) {
    return (
      <div className="rounded-xl border border-red-500/30 bg-card p-8">
        <p className="text-sm text-red-400">{loadError}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 text-sm text-[#d8ff43]">
          <BarChart3 size={16} />
          Performance overview
        </div>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Analytics
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Track ticket sales, revenue and attendee check-ins.
        </p>

        <p className="mt-3 text-xs text-muted-foreground">
        Live demo analytics · Based on Supabase records
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-card p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <Icon size={19} className="text-[#d8ff43]" />
              </div>

              <p className="mt-4 text-2xl font-semibold tracking-tight">
                {stat.value}
              </p>

              <p className="mt-2 text-xs text-muted-foreground">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-2">
            <Ticket size={18} className="text-[#d8ff43]" />
            <h2 className="font-semibold">Ticket overview</h2>
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Checked in</span>
                <span className="font-medium">{analytics.checkedIn}</span>
              </div>

              <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-[#d8ff43] transition-all"
                  style={{ width: `${analytics.checkInRate}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Not checked in</span>
              <span className="font-medium">{analytics.notCheckedIn}</span>
            </div>

            <div className="flex items-center justify-between border-t border-border pt-4 text-sm">
              <span className="text-muted-foreground">
                Total recorded tickets
              </span>
              <span className="font-semibold">{analytics.ticketsSold}</span>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-2">
            <Wallet size={18} className="text-[#d8ff43]" />
            <h2 className="font-semibold">Sales summary</h2>
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <p className="text-sm text-muted-foreground">Recorded revenue</p>
              <p className="mt-2 text-3xl font-semibold">
                {formatCurrency(analytics.revenue)}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-border pt-4 text-sm">
              <span className="text-muted-foreground">Unique orders</span>
              <span className="font-medium">
              {new Set(tickets.map((ticket) => ticket.order_id)).size}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Seeded ticket sales</span>
              <span className="font-medium">
                {analytics.seededSales.toLocaleString("en-IE")}
              </span>
            </div>
          </div>
        </section>
      </div>

      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="border-b border-border p-6">
          <div className="flex items-center gap-2">
            <CalendarDays size={18} className="text-[#d8ff43]" />
            <h2 className="font-semibold">Event performance</h2>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Recorded checkout activity by event.
          </p>
        </div>

        {analytics.eventPerformance.length === 0 ? (
          <div className="p-8 text-center text-sm text-muted-foreground">
            No events available yet.
          </div>
        ) : (
          <div className="divide-y divide-border">
            {analytics.eventPerformance.map((event) => {
              const percentage =
                event.capacity > 0
                  ? Math.min(
                      100,
                      Math.round(
                        ((event.sold + event.recordedTickets) /
                          event.capacity) *
                          100,
                      ),
                    )
                  : 0;

              return (
                <div key={event.id} className="space-y-3 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-medium">{event.name}</h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {event.location} · {event.date}
                      </p>
                    </div>

                    <span className="text-sm font-semibold">
                      {event.recordedTickets} recorded tickets
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-[#d8ff43]"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <div className="flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
                    <span>{percentage}% capacity including seeded sales</span>
                    <span>
                      Recorded revenue: {formatCurrency(event.recordedRevenue)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
