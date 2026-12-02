
"use server";

import { getSession } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import type { OrganizerEvent } from "@/lib/organizer/event-store";

type SupabaseEvent = {
  id: string;
  name: string;
  description: string;
  category: string;
  event_date: string;
  location: string;
  venue: string;
  image_url: string;
  sold: number;
  capacity: number;
  status: OrganizerEvent["status"];
  price: number;
  event_ticket_types: {
    id: string;
    name: string;
    price: number;
    capacity: number;
    sold: number;
  }[];
};

export async function getOrganizerEventsFromSupabase(): Promise<
  OrganizerEvent[]
> {
  const session = await getSession();

  if (!session) {
    throw new Error("Unauthorized");
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("events")
    .select(`
      id,
      name,
      description,
      category,
      event_date,
      location,
      venue,
      image_url,
      sold,
      capacity,
      status,
      price,
      event_ticket_types (
        id,
        name,
        price,
        capacity,
        sold
      )
    `)
    .order("event_date", { ascending: true });

  if (error) {
    console.error("[NIBIRU] Failed to load events:", error);
    throw new Error("Could not load events from Supabase.");
  }

  return ((data ?? []) as unknown as SupabaseEvent[]).map((event) => {
    const revenue = Number(event.sold) * Number(event.price);

    return {
      id: event.id,
      name: event.name,
      description: event.description,
      category: event.category,
      date: event.event_date,
      location: event.location,
      venue: event.venue,
      image: event.image_url,
      sold: Number(event.sold),
      capacity: Number(event.capacity),
      revenue: new Intl.NumberFormat("en-IE", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 2,
      }).format(revenue),
      status: event.status,
      ticketTypes: (event.event_ticket_types ?? []).map((ticket) => ({
        id: ticket.id,
        name: ticket.name,
        price: Number(ticket.price),
        capacity: Number(ticket.capacity),
      })),
    };
  });
}


export type EventDetailsUpdates = {
    name: string;
    description: string;
    category: string;
    date: string;
    location: string;
    venue: string;
    image: string;
  };
  
  export async function getOrganizerEventFromSupabase(
    id: string,
  ): Promise<OrganizerEvent | null> {
    const events = await getOrganizerEventsFromSupabase();
    return events.find((event) => event.id === id) ?? null;
  }
  
  export async function updateOrganizerEventInSupabase(
    id: string,
    updates: EventDetailsUpdates,
  ): Promise<OrganizerEvent | null> {
    const session = await getSession();
  
    if (!session) {
      throw new Error("Unauthorized");
    }
  
    if (
      !id ||
      !updates.name.trim() ||
      !updates.date.trim() ||
      !updates.location.trim() ||
      !updates.venue.trim()
    ) {
      throw new Error("Please complete all required fields.");
    }
  
    const supabase = await createClient();
  
    const { error } = await supabase
      .from("events")
      .update({
        name: updates.name.trim(),
        description: updates.description.trim(),
        category: updates.category,
        event_date: updates.date.trim(),
        location: updates.location.trim(),
        venue: updates.venue.trim(),
        image_url: updates.image.trim(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);
  
    if (error) {
      console.error("[NIBIRU] Event update failed:", error);
      throw new Error("Could not update this event.");
    }
  
    return getOrganizerEventFromSupabase(id);
  }
  
