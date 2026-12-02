
"use server";

import { getSession } from "@/lib/auth/session";
import { createAdminClient } from "@/lib/supabase/admin";

export type QrCheckInTicket = {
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

export type QrCheckInResult =
  | {
      success: true;
      status: "checked-in";
      ticket: QrCheckInTicket;
    }
  | {
      success: false;
      status:
        | "invalid"
        | "already-checked-in"
        | "wrong-event"
        | "unauthorized";
      message: string;
      ticket?: QrCheckInTicket;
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

function mapTicket(row: TicketRow): QrCheckInTicket {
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

export async function checkInTicketFromQr(
  qrValue: string,
  expectedEventId?: string
): Promise<QrCheckInResult> {
  const session = await getSession();

  if (!session) {
    return {
      success: false,
      status: "unauthorized",
      message: "Organizer authentication required.",
    };
  }

  let payload: unknown;

  try {
    payload = JSON.parse(qrValue);
  } catch {
    return {
      success: false,
      status: "invalid",
      message: "Invalid QR code format.",
    };
  }

  if (
    typeof payload !== "object" ||
    payload === null ||
    !("platform" in payload) ||
    !("ticketId" in payload) ||
    !("eventId" in payload)
  ) {
    return {
      success: false,
      status: "invalid",
      message: "QR code does not contain valid ticket information.",
    };
  }

  const qr = payload as {
    platform: unknown;
    ticketId: unknown;
    eventId: unknown;
  };

  if (
    qr.platform !== "NIBIRU" ||
    typeof qr.ticketId !== "string" ||
    typeof qr.eventId !== "string" ||
    !qr.ticketId.trim() ||
    !qr.eventId.trim()
  ) {
    return {
      success: false,
      status: "invalid",
      message: "This QR code is not a valid NIBIRU ticket.",
    };
  }

  if (expectedEventId && qr.eventId !== expectedEventId) {
    return {
      success: false,
      status: "wrong-event",
      message: "This ticket belongs to a different event.",
    };
  }

  const supabase = createAdminClient();

  // Verify that the event exists and that this organizer can manage it.
  const { data: event, error: eventError } = await supabase
    .from("events")
    .select("id, owner_id")
    .eq("id", qr.eventId)
    .maybeSingle();

  if (eventError) {
    console.error("QR event lookup failed:", eventError);
    throw new Error("Could not verify event access.");
  }

  if (!event) {
    return {
      success: false,
      status: "invalid",
      message: "Event not found.",
    };
  }

  if (
    session.role === "organizer" &&
    event.owner_id !== session.userId
  ) {
    return {
      success: false,
      status: "unauthorized",
      message: "You are not assigned to manage this event.",
    };
  }

  const { data: existing, error: lookupError } = await supabase
    .from("attendee_tickets")
    .select("*")
    .eq("ticket_id", qr.ticketId)
    .maybeSingle();

  if (lookupError) {
    console.error("QR ticket lookup failed:", lookupError);
    throw new Error("Could not verify this ticket.");
  }

  if (!existing || existing.event_id !== qr.eventId) {
    return {
      success: false,
      status: "invalid",
      message: "Ticket not found or QR information does not match.",
    };
  }

  if (existing.status !== "confirmed") {
    return {
      success: false,
      status: "invalid",
      message: "This ticket is not valid for entry.",
    };
  }

  if (existing.checked_in) {
    return {
      success: false,
      status: "already-checked-in",
      message: "This ticket has already been checked in.",
      ticket: mapTicket(existing as TicketRow),
    };
  }

  // Atomic conditional update prevents duplicate simultaneous check-ins.
  const { data: updated, error: updateError } = await supabase
    .from("attendee_tickets")
    .update({ checked_in: true })
    .eq("ticket_id", qr.ticketId)
    .eq("event_id", qr.eventId)
    .eq("status", "confirmed")
    .eq("checked_in", false)
    .select("*")
    .maybeSingle();

  if (updateError) {
    console.error("QR check-in update failed:", updateError);
    throw new Error("Could not complete ticket check-in.");
  }

  if (!updated) {
    const { data: current, error: currentError } = await supabase
      .from("attendee_tickets")
      .select("*")
      .eq("ticket_id", qr.ticketId)
      .maybeSingle();

    if (currentError) {
      console.error("QR ticket recheck failed:", currentError);
      throw new Error("Could not verify the current ticket status.");
    }

    if (current?.checked_in && current.event_id === qr.eventId) {
      return {
        success: false,
        status: "already-checked-in",
        message: "This ticket has already been checked in.",
        ticket: mapTicket(current as TicketRow),
      };
    }

    return {
      success: false,
      status: "invalid",
      message: "Ticket could not be checked in.",
    };
  }

  return {
    success: true,
    status: "checked-in",
    ticket: mapTicket(updated as TicketRow),
  };
}
