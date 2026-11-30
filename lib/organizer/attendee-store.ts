
export type AttendeeTicket = {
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

const STORAGE_KEY = "nibiru-attendee-tickets";

export function getAttendeeTickets(): AttendeeTicket[] {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) return [];

    const parsed: unknown = JSON.parse(stored);

    return Array.isArray(parsed) ? (parsed as AttendeeTicket[]) : [];
  } catch {
    return [];
  }
}

export function saveAttendeeTickets(
  tickets: AttendeeTicket[]
): void {
  if (typeof window === "undefined") return;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
}

export function addAttendeeOrder(order: {
  orderId: string;
  eventId: string;
  eventTitle: string;
  attendeeName: string;
  attendeeEmail: string;
  quantity: number;
  total: number;
  paymentMethod: string;
  createdAt: string;
}): AttendeeTicket[] {
  const existingTickets = getAttendeeTickets();

  // Prevent duplicate tickets for an already registered order.
  const orderAlreadyExists = existingTickets.some(
    (ticket) => ticket.orderId === order.orderId
  );

  if (orderAlreadyExists) {
    return existingTickets;
  }

  // Validate quantity before generating tickets.
  if (!Number.isInteger(order.quantity) || order.quantity < 1) {
    throw new Error("Order quantity must be a positive integer.");
  }

  const newTickets: AttendeeTicket[] = Array.from(
    { length: order.quantity },
    (_, index) => ({
      ...order,
      ticketId: `${order.orderId}-${String(index + 1).padStart(2, "0")}`,
      ticketNumber: index + 1,
      status: "confirmed",
      checkedIn: false,
    })
  );

  const updatedTickets = [...existingTickets, ...newTickets];

  saveAttendeeTickets(updatedTickets);

  return updatedTickets;
}

export function updateAttendeeCheckIn(
  ticketId: string,
  checkedIn: boolean
): AttendeeTicket[] {
  const updatedTickets = getAttendeeTickets().map((ticket) =>
    ticket.ticketId === ticketId
      ? { ...ticket, checkedIn }
      : ticket
  );

  saveAttendeeTickets(updatedTickets);

  return updatedTickets;
}


export type QrCheckInResult =
  | {
      success: true;
      status: "checked-in";
      ticket: AttendeeTicket;
    }
  | {
      success: false;
      status: "invalid" | "already-checked-in" | "wrong-event";
      message: string;
      ticket?: AttendeeTicket;
    };

export function checkInTicketFromQr(
  qrValue: string,
  expectedEventId?: string
): QrCheckInResult {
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
    typeof qr.eventId !== "string"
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

  const tickets = getAttendeeTickets();

  const ticket = tickets.find(
    (item) =>
      item.ticketId === qr.ticketId &&
      item.eventId === qr.eventId
  );

  if (!ticket) {
    return {
      success: false,
      status: "invalid",
      message: "Ticket not found.",
    };
  }

  if (ticket.checkedIn) {
    return {
      success: false,
      status: "already-checked-in",
      message: "This ticket has already been checked in.",
      ticket,
    };
  }

  const updatedTickets = updateAttendeeCheckIn(
    ticket.ticketId,
    true
  );

  const updatedTicket = updatedTickets.find(
    (item) => item.ticketId === ticket.ticketId
  );

  if (!updatedTicket) {
    return {
      success: false,
      status: "invalid",
      message: "Could not update ticket status.",
    };
  }

  return {
    success: true,
    status: "checked-in",
    ticket: updatedTicket,
  };
}

