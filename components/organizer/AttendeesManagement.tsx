"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, Users, Ticket, CheckCircle2, Clock3 } from "lucide-react";

import {
  getAttendeeTickets,
  updateAttendeeCheckIn,
  type AttendeeTicket,
} from "@/lib/organizer/attendee-store";
import QrScanner from "@/components/organizer/QrScanner";

type CheckInFilter = "All" | "Checked in" | "Not checked in";

export default function AttendeesManagement() {
  const [tickets, setTickets] = useState<AttendeeTicket[]>([]);
  const [search, setSearch] = useState("");
  const [eventFilter, setEventFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState<CheckInFilter>("All");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTickets(getAttendeeTickets());
    setIsLoaded(true);
  }, []);

  const events = useMemo(() => {
    return Array.from(
      new Map(
        tickets.map((ticket) => [ticket.eventId, ticket.eventTitle]),
      ).entries(),
    );
  }, [tickets]);

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const searchTerm = search.toLowerCase();

      const matchesSearch = [
        ticket.attendeeName,
        ticket.attendeeEmail,
        ticket.orderId,
        ticket.ticketId,
      ].some((value) => value.toLowerCase().includes(searchTerm));

      const matchesEvent =
        eventFilter === "All" || ticket.eventId === eventFilter;

      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "Checked in" && ticket.checkedIn) ||
        (statusFilter === "Not checked in" && !ticket.checkedIn);

      return matchesSearch && matchesEvent && matchesStatus;
    });
  }, [tickets, search, eventFilter, statusFilter]);

  const checkedInCount = tickets.filter((ticket) => ticket.checkedIn).length;

  const notCheckedInCount = tickets.length - checkedInCount;

  function handleCheckIn(ticket: AttendeeTicket) {
    const updatedTickets = updateAttendeeCheckIn(
      ticket.ticketId,
      !ticket.checkedIn,
    );

    setTickets(updatedTickets);
  }

  return (
    <div className="space-y-8">
      <section>
        <p className="text-sm text-muted-foreground">
          Manage ticket holders and event entry
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Attendees
        </h1>

        <QrScanner
          onCheckIn={() => {
            setTickets(getAttendeeTickets());
          }}
        />

        <p className="mt-2 text-sm text-muted-foreground">
          View registered attendees and manage individual ticket check-ins.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Total tickets</p>
            <Ticket size={18} className="text-muted-foreground" />
          </div>
          <p className="mt-3 text-3xl font-semibold">
            {isLoaded ? tickets.length.toLocaleString() : "—"}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Checked in</p>
            <CheckCircle2 size={18} className="text-primary" />
          </div>
          <p className="mt-3 text-3xl font-semibold">
            {isLoaded ? checkedInCount.toLocaleString() : "—"}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Not checked in</p>
            <Clock3 size={18} className="text-muted-foreground" />
          </div>
          <p className="mt-3 text-3xl font-semibold">
            {isLoaded ? notCheckedInCount.toLocaleString() : "—"}
          </p>
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex flex-col gap-4 border-b border-border p-5">
          <div className="relative max-w-md">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search attendees, email or ticket ID..."
              className="h-11 w-full rounded-lg border border-border bg-background pl-10 pr-4 text-sm outline-none transition focus:border-primary"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <select
              value={eventFilter}
              onChange={(event) => setEventFilter(event.target.value)}
              className="h-10 rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
            >
              <option value="All">All events</option>
              {events.map(([eventId, eventTitle]) => (
                <option key={eventId} value={eventId}>
                  {eventTitle}
                </option>
              ))}
            </select>

            {(["All", "Checked in", "Not checked in"] as const).map(
              (filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setStatusFilter(filter)}
                  className={`rounded-lg px-4 py-2 text-xs font-medium transition ${
                    statusFilter === filter
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {filter}
                </button>
              ),
            )}
          </div>
        </div>

        {!isLoaded ? (
          <p className="p-12 text-center text-sm text-muted-foreground">
            Loading attendees...
          </p>
        ) : filteredTickets.length === 0 ? (
          <div className="p-12 text-center">
            <Users size={32} className="mx-auto text-muted-foreground" />
            <h2 className="mt-4 font-semibold">No attendees found</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-secondary/40 text-xs text-muted-foreground">
                <tr>
                  <th className="px-5 py-4 font-medium">Attendee</th>
                  <th className="px-5 py-4 font-medium">Event</th>
                  <th className="px-5 py-4 font-medium">Ticket ID</th>
                  <th className="px-5 py-4 font-medium">Order</th>
                  <th className="px-5 py-4 font-medium">Check-in</th>
                  <th className="px-5 py-4 text-right font-medium">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-border">
                {filteredTickets.map((ticket) => (
                  <tr
                    key={ticket.ticketId}
                    className="transition hover:bg-secondary/20"
                  >
                    <td className="px-5 py-4">
                      <p className="font-medium">{ticket.attendeeName}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {ticket.attendeeEmail}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p>{ticket.eventTitle}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Ticket {ticket.ticketNumber} of {ticket.quantity}
                      </p>
                    </td>

                    <td className="px-5 py-4 font-mono text-xs">
                      {ticket.ticketId}
                    </td>

                    <td className="px-5 py-4 font-mono text-xs">
                      {ticket.orderId}
                    </td>

                    <td className="px-5 py-4">
                      {ticket.checkedIn ? (
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">
                          Checked in
                        </span>
                      ) : (
                        <span className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">
                          Pending
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleCheckIn(ticket)}
                        className="rounded-lg border border-border px-3 py-2 text-xs font-medium transition hover:border-primary hover:text-primary"
                      >
                        {ticket.checkedIn ? "Undo check-in" : "Check in"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="border-t border-border px-5 py-4">
          <p className="text-xs text-muted-foreground">
            {isLoaded
              ? `Showing ${filteredTickets.length} of ${tickets.length} tickets`
              : "Loading..."}
          </p>
        </div>
      </section>
    </div>
  );
}
