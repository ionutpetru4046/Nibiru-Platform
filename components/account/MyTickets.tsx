
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  LoaderCircle,
  MapPin,
  Ticket,
  XCircle,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import type { AttendeeTicket } from "@/lib/organizer/attendee-store";
import { downloadTicketPdf } from "@/lib/tickets/download-ticket-pdf";
import AccountNavigation from "@/components/account/AccountNavigation";

export default function MyTickets() {
  const [tickets, setTickets] = useState<AttendeeTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [downloadingTicketId, setDownloadingTicketId] = useState<string | null>(
    null
  );
  const [downloadError, setDownloadError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadTickets() {
      try {
        const supabase = createClient();

        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

        if (authError || !user) {
          throw new Error("Your session has expired. Please log in again.");
        }

        const { data, error } = await supabase
          .from("attendee_tickets")
          .select("*")
          .eq("status", "confirmed")
          .order("created_at", { ascending: false });

        if (error) {
          throw error;
        }

        if (!active) return;

        const mappedTickets: AttendeeTicket[] = (data ?? []).map(
          (ticket) => ({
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
          })
        );

        setTickets(mappedTickets);
      } catch (error) {
        console.error("My tickets loading failed:", error);

        if (active) {
          setLoadError(
            "Unable to load your tickets. Please refresh the page and try again."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadTickets();

    return () => {
      active = false;
    };
  }, []);

  async function handleDownload(ticket: AttendeeTicket) {
    setDownloadingTicketId(ticket.ticketId);
    setDownloadError("");

    try {
      await downloadTicketPdf(ticket);
    } catch (error) {
      console.error("Ticket PDF download failed:", error);

      setDownloadError(
        `Could not generate the PDF for ticket ${ticket.ticketId}. Please try again.`
      );
    } finally {
      setDownloadingTicketId(null);
    }
  }

  return (
    <main className="min-h-screen bg-[#111111] px-5 py-10 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/account"
          className="mb-10 inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#d8ff43]"
        >
          <ArrowLeft size={16} />
          Back to account
        </Link>

        <AccountNavigation />

        <div className="mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#d8ff43]">
            Participant account
          </p>

          <h1 className="text-4xl font-black tracking-tight md:text-5xl">
            My tickets<span className="text-[#d8ff43]">.</span>
          </h1>

          <p className="mt-3 text-sm text-white/45">
            Your digital passes, ready for your next experience.
          </p>
        </div>

        <div className="mb-8 flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#1b1b1b] p-5">
          <div className="flex items-center gap-3">
            <Ticket size={22} className="text-[#d8ff43]" />

            <div>
              <p className="font-semibold">Your ticket collection</p>
              <p className="mt-1 text-xs text-white/40">
                Keep your QR codes ready for check-in.
              </p>
            </div>
          </div>

          <span className="rounded-full bg-[#d8ff43]/10 px-3 py-1.5 text-sm font-bold text-[#d8ff43]">
            {loading ? "..." : `${tickets.length} tickets`}
          </span>
        </div>

        {downloadError && (
          <p
            role="alert"
            className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400"
          >
            {downloadError}
          </p>
        )}

        {loading ? (
          <div className="rounded-2xl border border-white/[0.08] bg-[#1b1b1b] p-12 text-center">
            <LoaderCircle
              size={28}
              className="mx-auto animate-spin text-[#d8ff43]"
            />
            <p className="mt-4 text-sm text-white/45">
              Loading your tickets...
            </p>
          </div>
        ) : loadError ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-500/20 bg-red-500/5 p-10 text-center"
          >
            <XCircle
              size={32}
              className="mx-auto mb-4 text-red-400"
            />
            <h2 className="text-lg font-bold">
              Tickets unavailable
            </h2>
            <p className="mt-2 text-sm text-red-300">
              {loadError}
            </p>
          </div>
        ) : tickets.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 bg-[#1b1b1b] px-6 py-16 text-center">
            <Ticket
              size={38}
              className="mx-auto mb-4 text-[#d8ff43]"
            />

            <h2 className="text-xl font-bold">No tickets yet</h2>

            <p className="mt-2 text-sm text-white/40">
              Once you purchase tickets, they will appear here.
            </p>

            <Link
              href="/#events"
              className="mt-6 inline-flex rounded-xl bg-[#d8ff43] px-5 py-3 text-sm font-bold text-black transition hover:bg-[#c8ef35]"
            >
              Discover events
            </Link>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {tickets.map((ticket) => {
              const isDownloading =
                downloadingTicketId === ticket.ticketId;

              return (
                <article
                  key={ticket.ticketId}
                  className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1b1b1b]"
                >
                  <div className="border-b border-dashed border-white/15 p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-black tracking-[0.2em] text-[#d8ff43]">
                        NIBIRU NEXTGEN
                      </span>

                      {ticket.checkedIn ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-3 py-1.5 text-xs font-semibold text-white/50">
                          <XCircle size={13} />
                          Already used
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d8ff43]/10 px-3 py-1.5 text-xs font-semibold text-[#d8ff43]">
                          <CheckCircle2 size={13} />
                          Valid
                        </span>
                      )}
                    </div>

                    <h2 className="mt-6 text-2xl font-bold">
                      {ticket.eventTitle}
                    </h2>

                    <div className="mt-5 space-y-3 text-sm text-white/55">
                      <p className="flex items-center gap-2">
                        <Ticket size={15} />
                        Ticket {ticket.ticketNumber} of {ticket.quantity}
                      </p>

                      <p className="flex items-center gap-2">
                        <MapPin size={15} />
                        {ticket.attendeeName}
                      </p>

                      <p className="flex items-center gap-2">
                        <Clock size={15} />
                        Purchased{" "}
                        {new Date(ticket.createdAt).toLocaleDateString(
                          "en-IE",
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          }
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-center p-6">
                    <div
                      className={`rounded-xl p-3 ${
                        ticket.checkedIn ? "bg-white/60" : "bg-white"
                      }`}
                    >
                      <QRCodeSVG
                        value={JSON.stringify({
                          platform: "NIBIRU",
                          ticketId: ticket.ticketId,
                          eventId: ticket.eventId,
                        })}
                        size={180}
                        level="H"
                        includeMargin
                        opacity={ticket.checkedIn ? 0.4 : 1}
                      />
                    </div>

                    <p className="mt-4 break-all text-center text-xs font-medium tracking-wider text-white/50">
                      {ticket.ticketId}
                    </p>

                    <p className="mt-2 text-center text-xs text-white/30">
                      {ticket.checkedIn
                        ? "This ticket has already been scanned."
                        : "Present this QR code at the event entrance."}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleDownload(ticket)}
                      disabled={isDownloading}
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#d8ff43] px-5 py-3.5 text-sm font-bold text-black transition hover:bg-[#c8ef35] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isDownloading ? (
                        <>
                          <LoaderCircle
                            size={17}
                            className="animate-spin"
                          />
                          Generating PDF...
                        </>
                      ) : (
                        <>
                          <Download size={17} />
                          Download PDF
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="mt-10 text-center text-xs text-white/30">
          Your tickets are securely loaded from your NIBIRU account.
        </p>
      </div>
    </main>
  );
}
