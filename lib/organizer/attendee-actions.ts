
"use server";

import { getSession } from "@/lib/auth/session";
import { createAdminClient } from "@/lib/supabase/admin";

export type OrganizerAttendeeTicket = {
  ticketId: string;
  orderId: string;
  eventId: string;
  eventTitle: string;
  attendeeName: string;
  attendeeEmail: string;
  ticketNumber: number;
  quantity: number;
  total: number;
  paymentMethod: string;
  status: "confirmed";
  checkedIn: boolean;
  createdAt: string;
};

type TicketRow = {
  ticket_id: string;
  order_id: string;
  event_id: string;
  event_title: string;
  attendee_name: string;
  attendee_email: string;
  ticket_number: number;
  quantity: number;
  total: number;
  payment_method: string;
  status: string;
  checked_in: boolean;
  created_at: string;
};

function mapTicket(row: TicketRow): OrganizerAttendeeTicket {
  return {
    ticketId: row.ticket_id,
    orderId: row.order_id,
    eventId: row.event_id,
    eventTitle: row.event_title,
    attendeeName: row.attendee_name,
    attendeeEmail: row.attendee_email,
    ticketNumber: row.ticket_number,
    quantity: row.quantity,
    total: Number(row.total),
    paymentMethod: row.payment_method,
    status: "confirmed",
    checkedIn: row.checked_in,
    createdAt: row.created_at,
  };
}

export async function getOrganizerAttendeeTickets(): Promise<
  OrganizerAttendeeTicket[]
> {
  const session = await getSession();

  if (!session) {
    throw new Error("Unauthorized");
  }

  const supabase = createAdminClient();

  let eventsQuery = supabase.from("events").select("id");

  if (session.role === "organizer") {
    eventsQuery = eventsQuery.eq("owner_id", session.userId);
  }

  const { data: events, error: eventsError } = await eventsQuery;

  if (eventsError) {
    throw new Error("Could not load organizer events.");
  }

  const eventIds = (events ?? []).map((event) => event.id);

  if (eventIds.length === 0) {
    return [];
  }

  const { data, error } = await supabase
    .from("attendee_tickets")
    .select(
      "ticket_id, order_id, event_id, event_title, attendee_name, attendee_email, ticket_number, quantity, total, payment_method, status, checked_in, created_at"
    )
    .in("event_id", eventIds)
    .eq("status", "confirmed")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error("Could not load attendee tickets.");
  }

  return (data ?? []).map((ticket) =>
    mapTicket(ticket as TicketRow)
  );
}

export async function updateOrganizerTicketCheckIn(
  ticketId: string,
  checkedIn: boolean
): Promise<OrganizerAttendeeTicket> {
  const session = await getSession();

  if (!session) {
    throw new Error("Unauthorized");
  }

  const supabase = createAdminClient();

  const { data: ticket, error: ticketError } = await supabase
    .from("attendee_tickets")
    .select("*")
    .eq("ticket_id", ticketId)
    .maybeSingle();

  if (ticketError || !ticket || ticket.status !== "confirmed") {
    throw new Error("Confirmed ticket not found.");
  }

  const { data: event, error: eventError } = await supabase
    .from("events")
    .select("id, owner_id")
    .eq("id", ticket.event_id)
    .maybeSingle();

  if (eventError || !event) {
    throw new Error("Event not found.");
  }

  if (
    session.role === "organizer" &&
    event.owner_id !== session.userId
  ) {
    throw new Error("You are not authorized to manage this event.");
  }

  if (ticket.checked_in === checkedIn) {
    return mapTicket(ticket as TicketRow);
  }

  const { data: updated, error: updateError } = await supabase
    .from("attendee_tickets")
    .update({ checked_in: checkedIn })
    .eq("ticket_id", ticketId)
    .eq("event_id", ticket.event_id)
    .eq("checked_in", !checkedIn)
    .select("*")
    .maybeSingle();

  if (updateError || !updated) {
    throw new Error("Could not update ticket check-in status.");
  }

  return mapTicket(updated as TicketRow);
}
