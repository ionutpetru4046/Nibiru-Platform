
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CalendarDays, MapPin, Ticket } from "lucide-react";
import {
  createOrganizerEvent,
  type OrganizerEvent,
} from "@/lib/organizer/event-store";

export default function CreateEventForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Music");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [venue, setVenue] = useState("");
  const [image, setImage] = useState("");
  const [ticketName, setTicketName] = useState("General Admission");
  const [price, setPrice] = useState("49");
  const [capacity, setCapacity] = useState("1000");
  const [error, setError] = useState("");

  function handleSubmit(status: "Draft" | "On sale") {
    setError("");

    const parsedPrice = Number(price);
    const parsedCapacity = Number(capacity);

    if (
      !name.trim() ||
      !description.trim() ||
      !date ||
      !location.trim() ||
      !venue.trim() ||
      !ticketName.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (
      !Number.isFinite(parsedPrice) ||
      parsedPrice < 0 ||
      !Number.isInteger(parsedCapacity) ||
      parsedCapacity < 1
    ) {
      setError("Enter a valid ticket price and capacity.");
      return;
    }

    const newEvent: OrganizerEvent = {
      id: `nibiru-${crypto.randomUUID()}`,
      name: name.trim(),
      description: description.trim(),
      category,
      date: new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      location: location.trim(),
      venue: venue.trim(),
      image: image.trim(),
      sold: 0,
      capacity: parsedCapacity,
      revenue: "€0.00",
      status,
      ticketTypes: [
        {
          id: crypto.randomUUID(),
          name: ticketName.trim(),
          price: parsedPrice,
          capacity: parsedCapacity,
        },
      ],
    };

    createOrganizerEvent(newEvent);
    router.push("/organizer/events");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <Link
          href="/organizer/events"
          className="mb-5 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-primary"
        >
          <ArrowLeft size={16} />
          Back to events
        </Link>

        <p className="text-sm text-muted-foreground">
          Organizer workspace
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Create event
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Set up your event and configure its first ticket type.
        </p>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          handleSubmit("On sale");
        }}
        className="space-y-6"
      >
        <section className="space-y-5 rounded-xl border border-border bg-card p-6">
          <div>
            <h2 className="font-semibold">Event details</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Basic information attendees will see.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Event name *
            </label>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Summer Music Festival"
              maxLength={100}
              className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Description *
            </label>
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Tell attendees what makes this event special..."
              rows={4}
              maxLength={2000}
              className="w-full rounded-lg border border-border bg-background p-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Category
            </label>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
            >
              <option>Music</option>
              <option>Festival</option>
              <option>Culture</option>
              <option>Nightlife</option>
              <option>Sports</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Event image URL
            </label>
            <input
              type="url"
              value={image}
              onChange={(event) => setImage(event.target.value)}
              placeholder="https://example.com/event-image.jpg"
              className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
            />
          </div>
        </section>

        <section className="space-y-5 rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-primary" />
            <h2 className="font-semibold">Date and location</h2>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Event date *
            </label>
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              min={new Date().toISOString().split("T")[0]}
              className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              City / location *
            </label>
            <input
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="e.g. Bucharest, Romania"
              className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Venue *
            </label>
            <input
              value={venue}
              onChange={(event) => setVenue(event.target.value)}
              placeholder="e.g. Arenele Romane"
              className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
            />
          </div>
        </section>

        <section className="space-y-5 rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-2">
            <Ticket size={18} className="text-primary" />
            <h2 className="font-semibold">Ticket configuration</h2>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Ticket type *
            </label>
            <input
              value={ticketName}
              onChange={(event) => setTicketName(event.target.value)}
              maxLength={60}
              className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Price (€) *
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Ticket capacity *
              </label>
              <input
                type="number"
                min="1"
                step="1"
                value={capacity}
                onChange={(event) => setCapacity(event.target.value)}
                className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
              />
            </div>
          </div>
        </section>

        {error && (
          <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </p>
        )}

        <div className="flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={() => handleSubmit("Draft")}
            className="rounded-lg border border-border px-5 py-3 text-sm font-medium transition hover:bg-secondary"
          >
            Save as draft
          </button>

          <button
            type="submit"
            className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Publish event
          </button>
        </div>
      </form>
    </div>
  );
}
