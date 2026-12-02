
"use server";

import { getSession } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export type AnalyticsTicket = {
  ticket_id: string;
  order_id: string;
  event_id: string;
  total: number;
  checked_in: boolean;
};

export async function getOrganizerAnalyticsTickets(): Promise<
  AnalyticsTicket[]
> {
  const session = await getSession();

  if (!session) {
    throw new Error("Unauthorized");
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("attendee_tickets")
    .select("ticket_id, order_id, event_id, total, checked_in")
    .eq("status", "confirmed");

  if (error) {
    throw new Error(`Failed to load analytics tickets: ${error.message}`);
  }

  return (data ?? []).map((ticket) => ({
    ticket_id: ticket.ticket_id,
    order_id: ticket.order_id,
    event_id: ticket.event_id,
    total: Number(ticket.total),
    checked_in: ticket.checked_in,
  }));
}
