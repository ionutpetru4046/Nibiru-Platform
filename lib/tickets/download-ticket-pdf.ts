
import { jsPDF } from "jspdf";
import QRCode from "qrcode";

import { events } from "@/data/events";
import type { AttendeeTicket } from "@/lib/organizer/attendee-store";

export async function downloadTicketPdf(ticket: AttendeeTicket) {
  const event = events.find((item) => item.id === ticket.eventId);

  if (!event) {
    throw new Error("Event information could not be found.");
  }

  const qrPayload = JSON.stringify({
    platform: "NIBIRU",
    ticketId: ticket.ticketId,
    eventId: ticket.eventId,
  });

  const qrImage = await QRCode.toDataURL(qrPayload, {
    errorCorrectionLevel: "H",
    margin: 1,
    width: 400,
    color: {
      dark: "#111111",
      light: "#FFFFFF",
    },
  });

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a5",
  });

  // Load Unicode font for Romanian characters
  const fontResponse = await fetch("/fonts/Geist-Regular.ttf");

  if (!fontResponse.ok) {
    throw new Error("Could not load PDF font.");
  }

  const fontBuffer = await fontResponse.arrayBuffer();
  const fontBytes = new Uint8Array(fontBuffer);

  let fontBinary = "";

  for (let i = 0; i < fontBytes.length; i++) {
    fontBinary += String.fromCharCode(fontBytes[i]);
  }

  pdf.addFileToVFS("Geist-Regular.ttf", btoa(fontBinary));
  pdf.addFont("Geist-Regular.ttf", "Geist", "normal");

  const pageWidth = 148;
  const dark = [17, 17, 17] as const;
  const lime = [216, 255, 67] as const;
  const muted = [110, 110, 110] as const;

  // Background
  pdf.setFillColor(...dark);
  pdf.rect(0, 0, pageWidth, 210, "F");

  // Branding
  pdf.setTextColor(255, 255, 255);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(23);
  pdf.text("NIBIRU", 13, 20);

  pdf.setTextColor(...lime);
  pdf.setFontSize(11);
  pdf.text("NEXTGEN", 13, 27);

  pdf.setTextColor(180, 180, 180);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(7);
  pdf.text("THE FUTURE OF LIVE EVENTS", 13, 34);

  pdf.setTextColor(...lime);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(9);
  pdf.text("DIGITAL EVENT PASS", 135, 21, {
    align: "right",
  });

  // Main ticket card
  pdf.setFillColor(255, 255, 255);
  pdf.roundedRect(9, 43, 130, 153, 4, 4, "F");

  // Event information
  pdf.setTextColor(...muted);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  pdf.text("EVENT", 17, 55);

  pdf.setTextColor(...dark);
  pdf.setFontSize(17);

  const titleLines = pdf.splitTextToSize(event.title, 70);
  pdf.text(titleLines, 17, 64);

  const detailsY = 64 + titleLines.length * 7 + 7;

  pdf.setFont("Geist", "normal");
  pdf.setFontSize(9);
  pdf.setTextColor(70, 70, 70);

  pdf.text(event.date, 17, detailsY);
  pdf.text(event.venue, 17, detailsY + 8);
  pdf.text(event.location, 17, detailsY + 16);

  // QR code
  pdf.addImage(qrImage, "PNG", 91, 73, 37, 37);

  pdf.setTextColor(...muted);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(7);
  pdf.text("SCAN AT EVENT ENTRANCE", 109.5, 114, {
    align: "center",
  });

  // Dashed divider
  pdf.setDrawColor(210, 210, 210);
  pdf.setLineDashPattern([2, 2], 0);
  pdf.line(17, 126, 131, 126);
  pdf.setLineDashPattern([], 0);

  // Attendee information
  pdf.setTextColor(...muted);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  pdf.text("ATTENDEE", 17, 137);
  pdf.text("TICKET", 85, 137);

  pdf.setTextColor(...dark);
  pdf.setFont("Geist", "normal");
  pdf.setFontSize(10);

  pdf.text(
    pdf.splitTextToSize(ticket.attendeeName, 60),
    17,
    145
  );

  pdf.setFont("helvetica", "normal");
  pdf.text(
    `${ticket.ticketNumber} / ${ticket.quantity}`,
    85,
    145
  );

  // Ticket reference
  pdf.setTextColor(...muted);
  pdf.setFontSize(7);
  pdf.text("TICKET ID", 17, 158);
  pdf.text("ORDER ID", 17, 172);

  pdf.setTextColor(...dark);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  pdf.text(ticket.ticketId, 17, 163);
  pdf.text(ticket.orderId, 17, 177);

  // Purchase information
  pdf.setTextColor(...muted);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(7);

  const purchaseDate = new Date(ticket.createdAt).toLocaleDateString(
    "en-IE",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  pdf.text(`Purchased: ${purchaseDate}`, 17, 187);

  // Footer
  pdf.setTextColor(...lime);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  pdf.text("NIBIRU NEXTGEN", 13, 204);

  pdf.setTextColor(170, 170, 170);
  pdf.setFont("helvetica", "normal");
  pdf.text(
    "Demo ticket - prototype environment",
    135,
    204,
    { align: "right" }
  );

  const safeTicketId = ticket.ticketId.replace(/[^a-zA-Z0-9-_]/g, "-");

  pdf.save(`nibiru-nextgen-${safeTicketId}.pdf`);
}
