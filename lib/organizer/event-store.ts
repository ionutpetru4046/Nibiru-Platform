
import { organizerEvents } from "@/data/organizer";
import { events as publicEvents } from "@/data/events";

const STORAGE_KEY = "nibiru-organizer-events";

export type OrganizerTicketType = {
  id: string;
  name: string;
  price: number;
  capacity: number;
};

export type OrganizerEvent = {
  id: string;
  name: string;
  description: string;
  category: string;
  date: string;
  location: string;
  venue: string;
  image: string;
  sold: number;
  capacity: number;
  revenue: string;
  status: "Draft" | "On sale" | "Selling fast" | "Coming soon";
  ticketTypes: OrganizerTicketType[];
};



export function getOrganizerEvents(): OrganizerEvent[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    const storedEvents: OrganizerEvent[] = stored
      ? (JSON.parse(stored) as OrganizerEvent[])
      : [];

    const existingIds = new Set(
      storedEvents.map((event) => event.id),
    );

    const missingEvents: OrganizerEvent[] = organizerEvents
      .filter((event) => !existingIds.has(event.id))
      .map((event) => ({
        ...event,
        description: "",
        category: "Music",
        venue: event.location,
        image: "",
        ticketTypes: [],
        status:
          event.status === "On sale" ||
          event.status === "Selling fast"
            ? event.status
            : "Coming soon",
      }));

    const mergedEvents = [...storedEvents, ...missingEvents];

    // Add a default General Admission ticket to public events
    // that do not already have ticket types.
    const normalizedEvents = mergedEvents.map((event) => {
      const publicEvent = publicEvents.find(
        (item) => item.id === event.id,
      );

      const existingTicketTypes = Array.isArray(event.ticketTypes)
        ? event.ticketTypes
        : [];

      if (!publicEvent || existingTicketTypes.length > 0) {
        return {
          ...event,
          ticketTypes: existingTicketTypes,
        };
      }

      return {
        ...event,
        ticketTypes: [
          {
            id: `${event.id}-general-admission`,
            name: "General Admission",
            price: publicEvent.price,
            capacity: event.capacity,
          },
        ],
      };
    });

    // Persist only when the stored data needs updating.
    const needsUpdate =
      !stored ||
      missingEvents.length > 0 ||
      normalizedEvents.some(
        (event, index) => event !== mergedEvents[index],
      );

    if (needsUpdate) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(normalizedEvents),
      );
    }

    return normalizedEvents;
  } catch {
    return [];
  }
}



export function getOrganizerEvent(id: string): OrganizerEvent | undefined {
  return getOrganizerEvents().find((event) => event.id === id);
}


export type TicketSaleResult =
  | { success: true; event: OrganizerEvent }
  | { success: false; error: string };

export function recordTicketSale(
  eventId: string,
  quantity: number,
): TicketSaleResult {
  if (!Number.isInteger(quantity) || quantity < 1) {
    return {
      success: false,
      error: "Invalid ticket quantity.",
    };
  }

  const events = getOrganizerEvents();
  const event = events.find((item) => item.id === eventId);

  if (!event) {
    return {
      success: false,
      error: "Event not found.",
    };
  }

  if (
    event.status !== "On sale" &&
    event.status !== "Selling fast"
  ) {
    return {
      success: false,
      error: "Tickets are not currently available for this event.",
    };
  }

  const ticketType =
    event.ticketTypes.find(
      (ticket) =>
        ticket.name.trim().toLowerCase() === "general admission",
    ) ??
    (event.ticketTypes.length === 1
      ? event.ticketTypes[0]
      : undefined);

  if (!ticketType) {
    return {
      success: false,
      error: "A valid ticket type is not available.",
    };
  }

  const totalCapacity = event.ticketTypes.reduce(
    (total, ticket) => total + ticket.capacity,
    0,
  );

  const availableTickets = totalCapacity - event.sold;

  if (quantity > availableTickets) {
    return {
      success: false,
      error: `Only ${Math.max(availableTickets, 0)} tickets are available.`,
    };
  }

  const updatedEvent: OrganizerEvent = {
    ...event,
    sold: event.sold + quantity,
  };

  const updatedEvents = events.map((item) =>
    item.id === eventId ? updatedEvent : item,
  );

  saveOrganizerEvents(updatedEvents);

  return {
    success: true,
    event: updatedEvent,
  };
}



export function saveOrganizerEvents(events: OrganizerEvent[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));

  console.log(
    "[NIBIRU STORE] Saved:",
    events.map((event) => ({
      id: event.id,
      sold: event.sold,
    })),
  );

  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new Event("nibiru-organizer-events-updated"),
    );

    console.log("[NIBIRU STORE] Event dispatched");
  }
}


export function createOrganizerEvent(event: OrganizerEvent) {
  const events = getOrganizerEvents();

  saveOrganizerEvents([event, ...events]);
}

export function updateOrganizerEvent(
  id: string,
  updates: Partial<Omit<OrganizerEvent, "id">>,
): OrganizerEvent | undefined {
  const events = getOrganizerEvents();
  const existingEvent = events.find((event) => event.id === id);

  if (!existingEvent) {
    return undefined;
  }

  const updatedEvent: OrganizerEvent = {
    ...existingEvent,
    ...updates,
    id: existingEvent.id,
  };

  const updatedEvents = events.map((event) =>
    event.id === id ? updatedEvent : event,
  );

  saveOrganizerEvents(updatedEvents);

  return updatedEvent;
}


export type TicketOperationResult =
  | { success: true; event: OrganizerEvent }
  | { success: false; error: string };

function validateTicketTypes(
  event: OrganizerEvent,
  ticketTypes: OrganizerTicketType[],
): string | null {
  if (ticketTypes.length === 0) {
    return "An event must have at least one ticket type.";
  }

  const names = ticketTypes.map((ticket) =>
    ticket.name.trim().toLowerCase(),
  );

  if (names.some((name) => !name)) {
    return "Ticket names cannot be empty.";
  }

  if (new Set(names).size !== names.length) {
    return "Ticket type names must be unique.";
  }

  for (const ticket of ticketTypes) {
    if (!Number.isFinite(ticket.price) || ticket.price < 0) {
      return "Ticket prices must be valid non-negative numbers.";
    }

    if (
      !Number.isInteger(ticket.capacity) ||
      ticket.capacity < 1
    ) {
      return "Ticket capacity must be a positive whole number.";
    }
  }

  const totalCapacity = ticketTypes.reduce(
    (total, ticket) => total + ticket.capacity,
    0,
  );

  if (totalCapacity < event.sold) {
    return `Total capacity cannot be lower than ${event.sold} tickets already sold.`;
  }

  return null;
}

function persistTicketTypes(
  event: OrganizerEvent,
  ticketTypes: OrganizerTicketType[],
): TicketOperationResult {
  const error = validateTicketTypes(event, ticketTypes);

  if (error) {
    return { success: false, error };
  }

  const updatedEvent: OrganizerEvent = {
    ...event,
    ticketTypes,
    capacity: ticketTypes.reduce(
      (total, ticket) => total + ticket.capacity,
      0,
    ),
  };

  const events = getOrganizerEvents().map((item) =>
    item.id === event.id ? updatedEvent : item,
  );

  saveOrganizerEvents(events);

  return { success: true, event: updatedEvent };
}

export function addTicketType(
  eventId: string,
  ticket: Omit<OrganizerTicketType, "id">,
): TicketOperationResult {
  const event = getOrganizerEvent(eventId);

  if (!event) {
    return { success: false, error: "Event not found." };
  }

  const newTicket: OrganizerTicketType = {
    ...ticket,
    id: crypto.randomUUID(),
  };

  return persistTicketTypes(event, [
    ...event.ticketTypes,
    newTicket,
  ]);
}

export function updateTicketType(
  eventId: string,
  ticketId: string,
  updates: Partial<Omit<OrganizerTicketType, "id">>,
): TicketOperationResult {
  const event = getOrganizerEvent(eventId);

  if (!event) {
    return { success: false, error: "Event not found." };
  }

  const ticketExists = event.ticketTypes.some(
    (ticket) => ticket.id === ticketId,
  );

  if (!ticketExists) {
    return { success: false, error: "Ticket type not found." };
  }

  const updatedTicketTypes = event.ticketTypes.map((ticket) =>
    ticket.id === ticketId
      ? { ...ticket, ...updates, id: ticket.id }
      : ticket,
  );

  return persistTicketTypes(event, updatedTicketTypes);
}

export function deleteTicketType(
  eventId: string,
  ticketId: string,
): TicketOperationResult {
  const event = getOrganizerEvent(eventId);

  if (!event) {
    return { success: false, error: "Event not found." };
  }

  const updatedTicketTypes = event.ticketTypes.filter(
    (ticket) => ticket.id !== ticketId,
  );

  if (updatedTicketTypes.length === event.ticketTypes.length) {
    return { success: false, error: "Ticket type not found." };
  }

  return persistTicketTypes(event, updatedTicketTypes);
}

