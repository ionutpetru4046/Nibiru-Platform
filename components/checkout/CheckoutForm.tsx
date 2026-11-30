
"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  LoaderCircle,
  LockKeyhole,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import { recordTicketSale } from "@/lib/organizer/event-store";
import { clearCheckoutAccess } from "@/lib/organizer/checkout-access";

type CheckoutFormProps = {
  eventId: string;
  eventTitle: string;
  quantity: number;
  total: number;
};

export default function CheckoutForm({
  eventId,
  eventTitle,
  quantity,
  total,
}: CheckoutFormProps) {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [error, setError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const submissionStarted = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submissionStarted.current) return;

    setError("");

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      setError("Invalid ticket quantity.");
      return;
    }

    if (!Number.isFinite(total) || total < 0) {
      setError("Invalid order total.");
      return;
    }

    submissionStarted.current = true;
    setIsProcessing(true);

    try {
      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw new Error(
          "Your session has expired. Please log in again."
        );
      }

      if (
        !user.email ||
        user.email.trim().toLowerCase() !== normalizedEmail
      ) {
        throw new Error(
          "Please use the email address associated with your account."
        );
      }

      const { data: profile, error: profileError } = await supabase
        .from("attendee_profiles")
        .select("full_name")
        .eq("id", user.id)
        .maybeSingle();

      if (profileError) {
        throw profileError;
      }

      if (!profile) {
        throw new Error(
          "Your participant profile could not be found. Please contact support."
        );
      }

      const saleResult = recordTicketSale(eventId, quantity);

      if (!saleResult.success) {
        throw new Error(saleResult.error);
      }

      const orderId = `NIBIRU-${Date.now().toString().slice(-8)}`;
      const createdAt = new Date().toISOString();

      const ticketRows = Array.from(
        { length: quantity },
        (_, index) => ({
          user_id: user.id,
          ticket_id: `${orderId}-${String(index + 1).padStart(2, "0")}`,
          order_id: orderId,
          event_id: eventId,
          event_title: eventTitle,
          attendee_name: normalizedName,
          attendee_email: normalizedEmail,
          ticket_number: index + 1,
          quantity,
          total,
          payment_method: paymentMethod,
          status: "confirmed",
          checked_in: false,
          created_at: createdAt,
        })
      );

      const { error: insertError } = await supabase
        .from("attendee_tickets")
        .insert(ticketRows);

      if (insertError) {
        throw insertError;
      }

      const order = {
        orderId,
        eventId,
        eventTitle,
        attendeeName: normalizedName,
        attendeeEmail: normalizedEmail,
        quantity,
        total,
        paymentMethod,
        status: "confirmed",
        createdAt,
      };

      sessionStorage.setItem(
        `nibiru-order-${orderId}`,
        JSON.stringify(order)
      );

      clearCheckoutAccess(eventId, quantity);

      router.push(`/confirmation/${orderId}`);
    } catch (caughtError) {
      console.error("Checkout failed:", caughtError);

      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "We couldn't complete your order. Please try again."
      );

      submissionStarted.current = false;
      setIsProcessing(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
      <div>
        <label
          htmlFor="attendee-name"
          className="mb-2 block text-sm text-white/70"
        >
          Full name
        </label>

        <input
          id="attendee-name"
          type="text"
          autoComplete="name"
          required
          minLength={2}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Your full name"
          className="w-full rounded-xl border border-white/10 bg-[#111111] px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-[#d8ff43]"
        />
      </div>

      <div>
        <label
          htmlFor="attendee-email"
          className="mb-2 block text-sm text-white/70"
        >
          Email address
        </label>

        <input
          id="attendee-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-xl border border-white/10 bg-[#111111] px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-[#d8ff43]"
        />

        <p className="mt-2 text-xs text-white/35">
          Use the email address associated with your NIBIRU account.
        </p>
      </div>

      <div>
        <p className="mb-3 text-sm text-white/70">
          Payment method
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-[#111111] p-4 has-[:checked]:border-[#d8ff43]">
            <input
              type="radio"
              name="payment"
              value="card"
              checked={paymentMethod === "card"}
              onChange={() => setPaymentMethod("card")}
              className="accent-[#d8ff43]"
            />
            <span className="text-sm">Credit / Debit card</span>
          </label>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-[#111111] p-4 has-[:checked]:border-[#d8ff43]">
            <input
              type="radio"
              name="payment"
              value="wallet"
              checked={paymentMethod === "wallet"}
              onChange={() => setPaymentMethod("wallet")}
              className="accent-[#d8ff43]"
            />
            <span className="text-sm">Digital wallet</span>
          </label>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isProcessing}
        className="flex w-full items-center justify-center gap-3 rounded-full bg-[#d8ff43] px-6 py-4 font-bold text-black transition hover:bg-[#c8ef35] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isProcessing ? (
          <>
            <LoaderCircle className="animate-spin" size={18} />
            Processing demo payment...
          </>
        ) : (
          <>
            Pay €{total.toFixed(2)}
            <ArrowRight size={18} />
          </>
        )}
      </button>

      <p className="flex items-center justify-center gap-2 text-xs text-white/35">
        <LockKeyhole size={13} />
        Prototype only — no real payment or card details are collected.
      </p>
    </form>
  );
}
