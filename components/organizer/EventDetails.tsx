
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Ticket,
  Wallet,
  Save,
} from "lucide-react";
import {
  getOrganizerEventFromSupabase,
  updateOrganizerEventInSupabase,
} from "@/lib/organizer/event-actions";

import type { OrganizerEvent } from "@/lib/organizer/event-store";

export default function EventDetails({ id }: { id: string }) {

  const [event, setEvent] = useState<OrganizerEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
  
    async function loadEvent() {
      try {
        const result = await getOrganizerEventFromSupabase(id);
  
        if (isMounted) {
          setEvent(result);
        }
      } catch (error) {
        console.error("[NIBIRU] Event loading failed:", error);
  
        if (isMounted) {
          setError(
            error instanceof Error
              ? error.message
              : "Could not load this event."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }
  
    setLoading(true);
    loadEvent();
  
    return () => {
      isMounted = false;
    };
  }, [id]);

  async function handleSave(
    eventData: React.FormEvent<HTMLFormElement>
  ) {
    eventData.preventDefault();
  
    if (!event) return;
  
    setSaving(true);
    setError("");
  
    const formData = new FormData(eventData.currentTarget);
  
    const updates = {
      name: String(formData.get("name") ?? "").trim(),
      description: String(formData.get("description") ?? "").trim(),
      category: String(formData.get("category") ?? ""),
      date: String(formData.get("date") ?? "").trim(),
      location: String(formData.get("location") ?? "").trim(),
      venue: String(formData.get("venue") ?? "").trim(),
      image: String(formData.get("image") ?? "").trim(),
    };
  
    if (
      !updates.name ||
      !updates.date ||
      !updates.location ||
      !updates.venue
    ) {
      setError("Please complete all required fields.");
      setSaving(false);
      return;
    }
  
    try {
      const updatedEvent = await updateOrganizerEventInSupabase(
        id,
        updates
      );
  
      if (!updatedEvent) {
        setError("Could not update this event.");
        return;
      }
  
      setEvent(updatedEvent);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Could not update this event."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="text-sm text-muted-foreground">Loading event...</p>;
  }

  if (!event) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">Event not found</h1>
        <Link
          href="/organizer/events"
          className="text-sm text-primary hover:underline"
        >
          Back to events
        </Link>
      </div>
    );
  }

  const soldPercentage =
    event.capacity > 0
      ? Math.min(100, Math.round((event.sold / event.capacity) * 100))
      : 0;

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <Link
          href="/organizer/events"
          className="mb-5 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
        >
          <ArrowLeft size={16} />
          Back to events
        </Link>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Event management</p>
            <h1 className="mt-2 text-3xl font-semibold">{event.name}</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {event.status} · {event.category}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-primary">
                    {event.status}
                </span>

                <Link
                    href={`/organizer/events/${event.id}/inventory`}
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                >
                    <Ticket size={16} />
                    Manage Ticket Inventory
                </Link>
                </div>
        </div>
      </div>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Ticket size={17} />
            Tickets sold
          </div>
          <p className="mt-3 text-3xl font-semibold">
            {event.sold.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            of {event.capacity.toLocaleString()} available
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Wallet size={17} />
            Revenue
          </div>
          <p className="mt-3 text-3xl font-semibold">{event.revenue}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Demo sales data
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays size={17} />
            Capacity sold
          </div>
          <p className="mt-3 text-3xl font-semibold">{soldPercentage}%</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${soldPercentage}%` }}
            />
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold">Event information</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Update the details of your event.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Event name *
            </label>
            <input
              name="name"
              defaultValue={event.name}
              required
              maxLength={100}
              className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Description *
            </label>
            <textarea
              name="description"
              defaultValue={event.description}
              maxLength={2000}
              rows={4}
              className="w-full rounded-lg border border-border bg-background p-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Category
            </label>
            <select
              name="category"
              defaultValue={event.category}
              className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
            >
              {["Music", "Festival", "Culture", "Nightlife", "Sports", "Other"].map(
                (category) => (
                  <option key={category}>{category}</option>
                ),
              )}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Date *</label>
            <input
              name="date"
              type="text"
              defaultValue={event.date}
              required
              className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                City / location *
              </label>
              <input
                name="location"
                defaultValue={event.location}
                required
                className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Venue *</label>
              <input
                name="venue"
                defaultValue={event.venue}
                required
                className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Image URL
            </label>
            <input
              name="image"
              type="url"
              defaultValue={event.image}
              className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-400">
              {error}
            </p>
          )}

          <div className="flex justify-end border-t border-border pt-5">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-50"
            >
              <Save size={16} />
              {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
