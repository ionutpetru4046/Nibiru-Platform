
"use client";

import { QRCodeSVG } from "qrcode.react";
import { CalendarDays, MapPin, Ticket } from "lucide-react";

export type TicketOrder = {
  orderId: string;
  eventId: string;
  eventTitle: string;
  attendeeName: string;
  attendeeEmail: string;
  quantity: number;
  total: number;
  paymentMethod: string;
  status: string;
  createdAt: string;
};

type DigitalTicketProps = {
  order: TicketOrder;
};

export default function DigitalTicket({ order }: DigitalTicketProps) {
  const tickets = Array.from(
    { length: order.quantity },
    (_, index) => ({
      ticketId: `${order.orderId}-${String(index + 1).padStart(2, "0")}`,
      number: index + 1,
    })
  );

  return (
    <section className="mt-10">
      <div className="mb-5 flex items-center gap-3">
        <Ticket className="text-[#d8ff43]" size={22} />
        <h2 className="text-xl font-semibold">Your digital tickets</h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {tickets.map((ticket) => (
          <article
            key={ticket.ticketId}
            className="overflow-hidden rounded-2xl border border-white/10 bg-[#1b1b1b]"
          >
            <div className="border-b border-dashed border-white/15 p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-[0.2em] text-[#d8ff43]">
                  NIBIRU
                </span>
                <span className="rounded-full bg-[#d8ff43]/10 px-3 py-1 text-xs text-[#d8ff43]">
                  Confirmed
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                {order.eventTitle}
              </h3>

              <div className="mt-5 space-y-3 text-sm text-white/55">
                <p className="flex items-center gap-2">
                  <Ticket size={15} />
                  Ticket {ticket.number} of {order.quantity}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin size={15} />
                  {order.attendeeName}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center p-6">
              <div className="rounded-xl bg-white p-3">
                <QRCodeSVG
                  value={JSON.stringify({
                    platform: "NIBIRU",
                    ticketId: ticket.ticketId,
                    eventId: order.eventId,
                  })}
                  size={180}
                  level="H"
                  includeMargin
                />
              </div>

              <p className="mt-4 text-xs font-medium tracking-wider text-white/50">
                {ticket.ticketId}
              </p>
              <p className="mt-2 text-center text-xs text-white/30">
                Demo QR code · Not valid for real-world entry
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
