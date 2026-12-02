
"use client";

import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import {
  Camera,
  CameraOff,
  CheckCircle2,
  XCircle,
  AlertCircle,
} from "lucide-react";

import {
  checkInTicketFromQr,
  type QrCheckInResult,
} from "@/lib/organizer/check-in-actions";

type QrScannerProps = {
  onCheckIn?: () => void;
};

export default function QrScanner({ onCheckIn }: QrScannerProps) {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const processingRef = useRef(false);

  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<QrCheckInResult | null>(null);
  const [error, setError] = useState("");

  async function stopScanner() {
    const scanner = scannerRef.current;

    if (!scanner) return;

    try {
      if (scanner.isScanning) {
        await scanner.stop();
      }
    } catch (error) {
      console.error("Could not stop QR scanner:", error);
    }

    scannerRef.current = null;
    setIsScanning(false);
  }

  async function startScanner() {
    setError("");
    setResult(null);
    processingRef.current = false;

    try {
      const scanner = new Html5Qrcode("nibiru-qr-reader");
      scannerRef.current = scanner;

      await scanner.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
          aspectRatio: 1,
        },
        async (decodedText) => {
          if (processingRef.current) return;

          processingRef.current = true;

          try {
            const checkInResult = await checkInTicketFromQr(decodedText);
          
            setResult(checkInResult);
          
            if (checkInResult.success) {
              onCheckIn?.();
            }
          } catch (error) {
            console.error("Ticket check-in failed:", error);
            setError("Could not verify this ticket. Please try again.");
          } finally {
            await stopScanner();
          }
        },
        () => {
          // Ignore frames without a detected QR code.
        }
      );

      setIsScanning(true);
    } catch (error) {
      console.error("QR scanner error:", error);
      scannerRef.current = null;
      setIsScanning(false);
      setError(
        "Could not access the camera. Check browser permissions and try again."
      );
    }
  }

  useEffect(() => {
    return () => {
      const scanner = scannerRef.current;

      if (scanner?.isScanning) {
        void scanner.stop().catch(console.error);
      }

      scannerRef.current = null;
    };
  }, []);

  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">QR Ticket Scanner</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Scan attendee tickets at the event entrance.
          </p>
        </div>

        <Camera className="text-primary" size={22} />
      </div>

      <div className="mt-5 overflow-hidden rounded-xl bg-black">
        <div id="nibiru-qr-reader" className="min-h-[280px] w-full" />
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        {!isScanning ? (
          <button
            type="button"
            onClick={startScanner}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
          >
            <Camera size={16} />
            Start scanning
          </button>
        ) : (
          <button
            type="button"
            onClick={stopScanner}
            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition hover:border-primary"
          >
            <CameraOff size={16} />
            Stop camera
          </button>
        )}

        {result && (
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setError("");
            }}
            className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition hover:border-primary"
          >
            Scan another ticket
          </button>
        )}
      </div>

      {error && (
        <div className="mt-4 flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {result && (
        <div
          className={`mt-5 rounded-xl border p-5 ${
            result.success
              ? "border-primary/30 bg-primary/10"
              : "border-destructive/30 bg-destructive/10"
          }`}
        >
          <div className="flex items-center gap-3">
            {result.success ? (
              <CheckCircle2 className="text-primary" size={24} />
            ) : (
              <XCircle className="text-destructive" size={24} />
            )}

            <h3 className="font-semibold">
              {result.success
                ? "Ticket accepted"
                : result.status === "already-checked-in"
                  ? "Already checked in"
                  : result.status === "wrong-event"
                    ? "Wrong event"
                    : "Invalid ticket"}
            </h3>
          </div>

          <p className="mt-3 text-sm text-muted-foreground">
            {result.success ? "Ticket successfully checked in." : result.message}
          </p>

          {result.ticket && (
            <div className="mt-4 space-y-2 border-t border-border/50 pt-4 text-sm">
              <p>
                <span className="text-muted-foreground">Attendee:</span>{" "}
                {result.ticket.attendeeName}
              </p>
              <p>
                <span className="text-muted-foreground">Event:</span>{" "}
                {result.ticket.eventTitle}
              </p>
              <p>
                <span className="text-muted-foreground">Ticket ID:</span>{" "}
                <span className="font-mono">
                  {result.ticket.ticketId}
                </span>
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
