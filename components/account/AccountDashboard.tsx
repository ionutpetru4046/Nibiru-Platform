
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Ticket,
  UserRound,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import type { AttendeeTicket } from "@/lib/organizer/attendee-store";
import AccountNavigation from "@/components/account/AccountNavigation";

type AttendeeProfile = {
  name: string;
  email: string;
};

export default function AccountDashboard() {
  const [tickets, setTickets] = useState<AttendeeTicket[]>([]);
  const [profile, setProfile] = useState<AttendeeProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadAccountData() {
      const supabase = createClient();

      try {
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

        if (authError || !user) {
          throw new Error("Unable to load your authenticated account.");
        }

        const [profileResult, ticketsResult] = await Promise.all([
          supabase
            .from("attendee_profiles")
            .select("full_name")
            .eq("id", user.id)
            .maybeSingle(),

          supabase
            .from("attendee_tickets")
            .select("*")
            .eq("status", "confirmed")
            .order("created_at", { ascending: false }),
        ]);

        if (profileResult.error) {
          throw profileResult.error;
        }

        if (ticketsResult.error) {
          throw ticketsResult.error;
        }

        if (!active) return;

        const fullName =
          profileResult.data?.full_name?.trim() ||
          user.user_metadata?.full_name?.trim() ||
          "Guest";

        setProfile({
          name: fullName,
          email: user.email ?? "",
        });

        const mappedTickets: AttendeeTicket[] = (
          ticketsResult.data ?? []
        ).map((ticket) => ({
          ticketId: ticket.ticket_id,
          orderId: ticket.order_id,
          eventId: ticket.event_id,
          eventTitle: ticket.event_title,
          attendeeName: ticket.attendee_name,
          attendeeEmail: ticket.attendee_email,
          ticketNumber: ticket.ticket_number,
          quantity: ticket.quantity,
          total: Number(ticket.total),
          paymentMethod: ticket.payment_method,
          status: "confirmed",
          checkedIn: ticket.checked_in,
          createdAt: ticket.created_at,
        }));

        setTickets(mappedTickets);
      } catch (error) {
        console.error("Account dashboard loading failed:", error);

        if (active) {
          setLoadError(
            "Unable to load your account data. Please try again."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadAccountData();

    return () => {
      active = false;
    };
  }, []);

  const attendeeName =
    profile?.name || tickets[0]?.attendeeName || "Guest";

  const attendeeEmail =
    profile?.email || tickets[0]?.attendeeEmail || "No tickets yet";

  const orders = useMemo(() => {
    const grouped = new Map<string, AttendeeTicket[]>();

    tickets.forEach((ticket) => {
      const existing = grouped.get(ticket.orderId) ?? [];
      grouped.set(ticket.orderId, [...existing, ticket]);
    });

    return Array.from(grouped.entries())
      .map(([orderId, items]) => ({
        orderId,
        tickets: items,
        eventTitle: items[0].eventTitle,
        createdAt: items[0].createdAt,
        total: items[0].total,
      }))
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      );
  }, [tickets]);

  const totalSpent = orders.reduce(
    (sum, order) => sum + order.total,
    0
  );

  const checkedInCount = tickets.filter(
    (ticket) => ticket.checkedIn
  ).length;

  const stats = [
    {
      label: "Total tickets",
      value: tickets.length,
      icon: Ticket,
    },
    {
      label: "Total orders",
      value: orders.length,
      icon: CalendarDays,
    },
    {
      label: "Total spent",
      value: `€${totalSpent.toFixed(2)}`,
      icon: ArrowUpRight,
    },
    {
      label: "Checked in",
      value: checkedInCount,
      icon: CheckCircle2,
    },
  ];

  return (
    <main className="min-h-screen bg-[#111111] px-5 py-10 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#d8ff43]"
        >
          <ArrowLeft size={16} />
          Back to events
        </Link>

        <AccountNavigation />

        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#d8ff43]">
              Participant account
            </p>

            <h1 className="text-4xl font-black tracking-tight md:text-5xl">
              Welcome back, {attendeeName.split(" ")[0]}.
            </h1>

            <p className="mt-3 text-sm text-white/45">
              Manage your tickets and keep track of your events.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1b1b1b] px-4 py-3">
            <UserRound className="text-[#d8ff43]" size={20} />

            <div>
              <p className="text-sm font-semibold">{attendeeName}</p>
              <p className="text-xs text-white/40">{attendeeEmail}</p>
            </div>
          </div>
        </div>

        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/[0.08] bg-[#1b1b1b] p-6"
              >
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm text-white/45">
                    {stat.label}
                  </p>
                  <Icon size={19} className="text-[#d8ff43]" />
                </div>

                <p className="text-3xl font-black">
                  {loading ? "—" : stat.value}
                </p>
              </div>
            );
          })}
        </div>

        <section>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Your orders</h2>
              <p className="mt-1 text-sm text-white/40">
                Your recent ticket purchases.
              </p>
            </div>

            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">
              {loading ? "..." : `${orders.length} orders`}
            </span>
          </div>

          {loading ? (
            <div className="rounded-2xl border border-white/[0.08] bg-[#1b1b1b] p-10 text-center text-sm text-white/50">
              Loading your tickets...
            </div>
          ) : loadError ? (
            <div className="rounded-2xl border border-red-400/20 bg-red-400/5 p-8 text-center text-sm text-red-300">
              {loadError}
            </div>
          ) : orders.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-[#1b1b1b] px-6 py-16 text-center">
              <Ticket
                size={36}
                className="mx-auto mb-4 text-[#d8ff43]"
              />

              <h3 className="text-lg font-bold">No tickets yet</h3>

              <p className="mt-2 text-sm text-white/40">
                Your purchased tickets will appear here.
              </p>

              <Link
                href="/#events"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#d8ff43] px-5 py-3 text-sm font-bold text-black transition hover:bg-[#c8ef35]"
              >
                Explore events
                <ArrowUpRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <article
                  key={order.orderId}
                  className="rounded-2xl border border-white/[0.08] bg-[#1b1b1b] p-5 md:p-6"
                >
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                      <p className="text-lg font-bold">
                        {order.eventTitle}
                      </p>

                      <p className="mt-2 text-xs text-white/40">
                        Order {order.orderId}
                      </p>

                      <p className="mt-1 text-xs text-white/40">
                        {new Date(order.createdAt).toLocaleDateString(
                          "en-IE",
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          }
                        )}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-5">
                      <div>
                        <p className="text-xs text-white/40">Tickets</p>
                        <p className="mt-1 font-bold">
                          {order.tickets.length}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-white/40">Total</p>
                        <p className="mt-1 font-bold">
                          €{order.total.toFixed(2)}
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d8ff43]/10 px-3 py-1.5 text-xs font-semibold text-[#d8ff43]">
                        <CheckCircle2 size={13} />
                        Confirmed
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.08] pt-4">
                    {order.tickets.map((ticket) => (
                      <span
                        key={ticket.ticketId}
                        className={`rounded-lg px-3 py-2 text-xs ${
                          ticket.checkedIn
                            ? "bg-white/[0.06] text-white/40"
                            : "bg-[#d8ff43]/10 text-[#d8ff43]"
                        }`}
                      >
                        Ticket #{ticket.ticketNumber}
                        {ticket.checkedIn ? " · Used" : " · Valid"}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <div className="mt-10 flex items-center gap-2 text-xs text-white/30">
          <Clock size={14} />
          Your account data is securely loaded from NIBIRU.
        </div>
      </div>
    </main>
  );
}
