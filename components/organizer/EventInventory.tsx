
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Pencil,
  Plus,
  Ticket,
  Trash2,
  Users,
} from "lucide-react";

import {
  addTicketType,
  deleteTicketType,
  getOrganizerEvent,
  updateTicketType,
  type OrganizerEvent,
  type OrganizerTicketType,
} from "@/lib/organizer/event-store";


type TicketForm = {
  name: string;
  price: string;
  capacity: string;
};

const emptyForm: TicketForm = {
  name: "",
  price: "",
  capacity: "",
};

export default function EventInventory({
  eventId,
}: {
  eventId: string;
}) {
  const [event, setEvent] = useState<OrganizerEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<TicketForm>(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const currentEvent = getOrganizerEvent(eventId);
    setEvent(currentEvent ?? null);
    setLoading(false);
  }, [eventId]);

  function handleChange(field: keyof TicketForm, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleEdit(ticket: OrganizerTicketType) {
    setEditingId(ticket.id);
    setForm({
      name: ticket.name,
      price: String(ticket.price),
      capacity: String(ticket.capacity),
    });
    setError("");
    setSuccess("");
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!event) return;

    setError("");
    setSuccess("");

    const name = form.name.trim();
    const price = Number(form.price);
    const capacity = Number(form.capacity);

    if (!name) {
      setError("Enter a ticket type name.");
      return;
    }

    if (form.price.trim() === "" || !Number.isFinite(price) || price < 0) {
      setError("Enter a valid non-negative ticket price.");
      return;
    }

    if (
      form.capacity.trim() === "" ||
      !Number.isInteger(capacity) ||
      capacity < 1
    ) {
      setError("Capacity must be a positive whole number.");
      return;
    }

    setSaving(true);

    const result = editingId
      ? updateTicketType(event.id, editingId, {
          name,
          price,
          capacity,
        })
      : addTicketType(event.id, {
          name,
          price,
          capacity,
        });

    setSaving(false);

    if (!result.success) {
      setError(result.error);
      return;
    }

    setEvent(result.event);
    setSuccess(
      editingId
        ? "Ticket type updated successfully."
        : "Ticket type added successfully."
    );
    resetForm();
  }

  function handleDelete(ticketId: string) {
    if (!event) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this ticket type?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    const result = deleteTicketType(event.id, ticketId);

    if (!result.success) {
      setError(result.error);
      return;
    }

    setEvent(result.event);
    setSuccess("Ticket type deleted successfully.");

    if (editingId === ticketId) {
      resetForm();
    }
  }

  if (loading) {
    return (
      <div className="p-8 text-sm text-muted-foreground">
        Loading ticket inventory...
      </div>
    );
  }

  if (!event) {
    return (
      <div className="space-y-4 p-8">
        <p className="text-sm text-red-400">
          Event not found.
        </p>
        <Link
          href="/organizer/events"
          className="text-sm text-[#d8ff43] hover:underline"
        >
          Back to events
        </Link>
      </div>
    );
  }

  const totalCapacity = event.ticketTypes.reduce(
    (total, ticket) => total + ticket.capacity,
    0
  );

  const availableTickets = Math.max(
    totalCapacity - event.sold,
    0
  );

  return (
    <div className="space-y-8">
      <div>
        <Link
          href={`/organizer/events/${event.id}`}
          className="mb-5 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to event
        </Link>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#d8ff43]">
            Event management
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Ticket inventory
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Manage ticket types and capacity for {event.name}.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-[#1b1b1b] p-5">
          <div className="mb-3 flex items-center gap-2 text-muted-foreground">
            <Ticket size={17} />
            <span className="text-sm">Total capacity</span>
          </div>
          <p className="text-3xl font-semibold text-white">
            {totalCapacity.toLocaleString()}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#1b1b1b] p-5">
          <div className="mb-3 flex items-center gap-2 text-muted-foreground">
            <Users size={17} />
            <span className="text-sm">Tickets sold</span>
          </div>
          <p className="text-3xl font-semibold text-white">
            {event.sold.toLocaleString()}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#1b1b1b] p-5">
          <div className="mb-3 flex items-center gap-2 text-muted-foreground">
            <Ticket size={17} />
            <span className="text-sm">Available tickets</span>
          </div>
          <p className="text-3xl font-semibold text-[#d8ff43]">
            {availableTickets.toLocaleString()}
          </p>
        </div>
      </div>

      <section className="rounded-xl border border-white/10 bg-[#1b1b1b]">
        <div className="border-b border-white/10 p-5">
          <h2 className="text-lg font-semibold text-white">
            Ticket types
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Configure prices and available quantities.
          </p>
        </div>

        {event.ticketTypes.length === 0 ? (
          <div className="p-8 text-center">
            <Ticket className="mx-auto mb-3 text-muted-foreground" size={28} />
            <p className="font-medium text-white">
              No ticket types yet
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Add your first ticket type using the form below.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-white/10">
            {event.ticketTypes.map((ticket) => (
              <div
                key={ticket.id}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="font-medium text-white">
                    {ticket.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    €{ticket.price.toFixed(2)} ·{" "}
                    {ticket.capacity.toLocaleString()} tickets
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(ticket)}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-white transition hover:bg-white/10"
                  >
                    <Pencil size={14} />
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(ticket.id)}
                    className="inline-flex items-center gap-2 rounded-lg border border-red-500/20 px-3 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="rounded-xl border border-white/10 bg-[#1b1b1b] p-5">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-white">
            {editingId ? "Edit ticket type" : "Add ticket type"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {editingId
              ? "Update the selected ticket type."
              : "Create a new ticket category for this event."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="ticket-name"
              className="mb-2 block text-sm text-muted-foreground"
            >
              Ticket name
            </label>
            <input
              id="ticket-name"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="e.g. General Admission"
              className="w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3 text-sm text-white outline-none transition focus:border-[#d8ff43]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="ticket-price"
                className="mb-2 block text-sm text-muted-foreground"
              >
                Price (€)
              </label>
              <input
                id="ticket-price"
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(e) => handleChange("price", e.target.value)}
                placeholder="49.99"
                className="w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3 text-sm text-white outline-none transition focus:border-[#d8ff43]"
              />
            </div>

            <div>
              <label
                htmlFor="ticket-capacity"
                className="mb-2 block text-sm text-muted-foreground"
              >
                Capacity
              </label>
              <input
                id="ticket-capacity"
                type="number"
                min="1"
                step="1"
                value={form.capacity}
                onChange={(e) => handleChange("capacity", e.target.value)}
                placeholder="500"
                className="w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3 text-sm text-white outline-none transition focus:border-[#d8ff43]"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          {success && (
            <p className="rounded-lg border border-[#d8ff43]/20 bg-[#d8ff43]/5 p-3 text-sm text-[#d8ff43]">
              {success}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#d8ff43] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#c8ef35] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {editingId ? <Pencil size={15} /> : <Plus size={16} />}
              {saving
                ? "Saving..."
                : editingId
                  ? "Save changes"
                  : "Add ticket type"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-white/10 px-5 py-3 text-sm text-white transition hover:bg-white/10"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
