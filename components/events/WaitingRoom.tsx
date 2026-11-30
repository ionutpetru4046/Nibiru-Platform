
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Users,
} from "lucide-react";

import { saveQueueSession } from "@/lib/organizer/queue-store";
import {
  grantCheckoutAccess,
  hasCheckoutAccess,
} from "@/lib/organizer/checkout-access";

type QueueState = {
  position: number;
  initialPosition: number;
};

type WaitingRoomProps = {
  eventId: string;
  eventTitle: string;
  quantity: number;
};

export default function WaitingRoom({
  eventId,
  eventTitle,
  quantity,
}: WaitingRoomProps) {
  const storageKey = `nibiru-queue-${eventId}-${quantity}`;

  const [queue, setQueue] = useState<QueueState | null>(null);
  const [accessExpired, setAccessExpired] = useState(false);

  const previousPosition = useRef<number | null>(null);

  useEffect(() => {
    previousPosition.current = null;
    setAccessExpired(false);
    setQueue(null);

    try {
      const stored = sessionStorage.getItem(storageKey);

      if (stored) {
        const parsed = JSON.parse(stored) as QueueState;

        if (
          Number.isInteger(parsed.position) &&
          Number.isInteger(parsed.initialPosition) &&
          parsed.initialPosition > 0 &&
          parsed.position >= 0 &&
          parsed.position <= parsed.initialPosition
        ) {
          setQueue(parsed);
          return;
        }
      }
    } catch {
      sessionStorage.removeItem(storageKey);
    }

    const initialPosition = Math.floor(Math.random() * 61) + 120;

    const initialQueue = {
      position: initialPosition,
      initialPosition,
    };

    sessionStorage.setItem(storageKey, JSON.stringify(initialQueue));
    setQueue(initialQueue);
  }, [storageKey]);

  // Grant access only when the queue transitions from a positive
  // position to zero. Reloading an already completed queue cannot
  // generate a fresh access token.
  useEffect(() => {
    if (!queue) return;

    const previous = previousPosition.current;
    previousPosition.current = queue.position;

    if (previous !== null && previous > 0 && queue.position === 0) {
      grantCheckoutAccess(eventId, quantity);
      setAccessExpired(false);
    }
  }, [queue?.position, eventId, quantity]);

  // Check whether access has expired when the completed queue loads.
  useEffect(() => {
    if (queue?.position !== 0) return;

    setAccessExpired(!hasCheckoutAccess(eventId, quantity));
  }, [queue?.position, eventId, quantity]);

  useEffect(() => {
    if (!queue) return;

    saveQueueSession({
      id: storageKey,
      eventId,
      eventTitle,
      quantity,
      position: queue.position,
      initialPosition: queue.initialPosition,
      status: queue.position === 0 ? "access-granted" : "waiting",
      updatedAt: new Date().toISOString(),
    });
  }, [queue, storageKey, eventId, eventTitle, quantity]);

  useEffect(() => {
    if (!queue || queue.position <= 0) return;

    const interval = window.setInterval(() => {
      setQueue((current) => {
        if (!current || current.position <= 0) return current;

        const progress = Math.floor(Math.random() * 16) + 10;

        const updatedQueue = {
          ...current,
          position: Math.max(0, current.position - progress),
        };

        sessionStorage.setItem(
          storageKey,
          JSON.stringify(updatedQueue),
        );

        return updatedQueue;
      });
    }, 1400);

    return () => window.clearInterval(interval);
  }, [queue?.position, storageKey]);

  const progress = queue
    ? Math.round(
        ((queue.initialPosition - queue.position) /
          queue.initialPosition) *
          100,
      )
    : 0;

  const accessGranted =
    queue?.position === 0 && !accessExpired;

  function rejoinQueue() {
    const initialPosition = Math.floor(Math.random() * 61) + 120;

    const newQueue = {
      position: initialPosition,
      initialPosition,
    };

    previousPosition.current = null;
    setAccessExpired(false);

    sessionStorage.setItem(storageKey, JSON.stringify(newQueue));
    setQueue(newQueue);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#111111] px-5 py-12 text-[#f5f5f0]">
      <div className="w-full max-w-xl">
        <Link
          href={`/events/${eventId}`}
          className="mb-10 inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#d8ff43]"
        >
          <ArrowLeft size={16} />
          Back to event
        </Link>

        <div className="rounded-3xl border border-white/10 bg-[#1b1b1b] p-7 md:p-10">
          <div className="flex items-center justify-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-[#d8ff43]/10">
              {accessGranted ? (
                <CheckCircle2 size={28} className="text-[#d8ff43]" />
              ) : (
                <ShieldCheck size={28} className="text-[#d8ff43]" />
              )}
            </div>
          </div>

          <div className="mt-7 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d8ff43]">
              NIBIRU · ON-SALE ACCESS
            </p>

            <h1 className="mt-4 text-3xl font-bold md:text-4xl">
              {accessGranted
                ? "You're up next!"
                : accessExpired
                  ? "Your access has expired"
                  : "You're in the waiting room"}
            </h1>

            <p className="mt-4 text-sm leading-6 text-white/50">
              {accessGranted
                ? "Your place in the queue is ready. Continue to secure your tickets."
                : accessExpired
                  ? "Your checkout access has expired. Rejoin the queue to receive a new access window."
                  : "We're managing event traffic to provide a fair ticket purchasing experience."}
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-[#111111] p-6">
            <p className="text-center text-sm text-white/50">
              {eventTitle}
            </p>

            <div className="mt-6 flex items-center justify-center gap-3">
              <Users size={19} className="text-[#d8ff43]" />
              <span className="text-sm text-white/60">
                Your queue position
              </span>
            </div>

            <div className="mt-2 text-center">
              {queue ? (
                <span className="text-6xl font-bold tabular-nums tracking-tight">
                  {accessGranted
                    ? "READY"
                    : accessExpired
                      ? "EXPIRED"
                      : `#${queue.position}`}
                </span>
              ) : (
                <span className="text-5xl font-bold text-white/30">
                  ...
                </span>
              )}
            </div>

            <div className="mt-7">
              <div className="flex justify-between text-xs text-white/40">
                <span>Queue progress</span>
                <span>{progress}%</span>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#d8ff43] transition-all duration-1000"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-white/40">
              {accessGranted ? (
                <CheckCircle2 size={15} className="text-[#d8ff43]" />
              ) : (
                <Clock3 size={15} />
              )}

              {accessGranted
                ? "Access granted"
                : accessExpired
                  ? "Checkout access expired"
                  : "Please keep this page open"}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between text-sm">
            <span className="text-white/40">Tickets selected</span>
            <span className="font-medium">{quantity}</span>
          </div>

          {accessGranted && (
            <Link
              href={`/checkout?event=${encodeURIComponent(eventId)}&quantity=${quantity}`}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#d8ff43] px-6 py-4 font-semibold text-[#111111] transition hover:bg-white"
            >
              Continue to checkout
              <ArrowRight size={18} />
            </Link>
          )}

          {accessExpired && (
            <button
              type="button"
              onClick={rejoinQueue}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#d8ff43] px-6 py-4 font-semibold text-[#111111] transition hover:bg-white"
            >
              Rejoin waiting room
              <ArrowRight size={18} />
            </button>
          )}
        </div>

        <p className="mt-6 text-center text-xs leading-5 text-white/30">
          Demo queue simulation. Position updates are simulated locally
          and do not represent a production waiting room.
        </p>
      </div>
    </main>
  );
}
