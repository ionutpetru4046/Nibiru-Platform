
"use client";

import { useState } from "react";
import Link from "next/link";
import type { Event } from "@/data/events";
import { Minus, Plus, ArrowRight } from "lucide-react";

type TicketSelectorProps = {
  event: Event;
};

export default function TicketSelector({ event }: TicketSelectorProps) {
  const [quantity, setQuantity] = useState(1);

  const total = event.price * quantity;

  return (
    <section className="rounded-2xl border border-white/10 bg-[#1b1b1b] p-6">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d8ff43]">
          Select your tickets
        </p>

        <h2 className="mt-2 text-2xl font-semibold">
          General admission
        </h2>

        <p className="mt-2 text-sm text-white/50">
          Standard access to the event.
        </p>
      </div>

      <div className="flex items-center justify-between border-y border-white/10 py-5">
        <div>
          <p className="font-medium">General admission</p>
          <p className="mt-1 text-sm text-white/50">
            €{event.price.toFixed(2)} / ticket
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              setQuantity((current) => Math.max(1, current - 1))
            }
            disabled={quantity <= 1}
            aria-label="Remove one ticket"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition hover:border-[#d8ff43] disabled:opacity-30"
          >
            <Minus size={15} />
          </button>

          <span className="w-5 text-center font-medium tabular-nums">
            {quantity}
          </span>

          <button
            type="button"
            onClick={() =>
              setQuantity((current) => Math.min(6, current + 1))
            }
            disabled={quantity >= 6}
            aria-label="Add one ticket"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition hover:border-[#d8ff43] disabled:opacity-30"
          >
            <Plus size={15} />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between py-5">
        <span className="text-sm text-white/50">Total</span>
        <span className="text-2xl font-semibold tabular-nums">
          €{total.toFixed(2)}
        </span>
      </div>

      <Link
        href={`/waiting-room?event=${encodeURIComponent(event.id)}&quantity=${quantity}`}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#d8ff43] px-6 py-4 font-semibold text-[#111111] transition hover:bg-white"
      >
        Join waiting room
        <ArrowRight size={18} />
      </Link>

      <p className="mt-4 text-center text-xs text-white/35">
        Maximum 6 tickets per order
      </p>
    </section>
  );
}
