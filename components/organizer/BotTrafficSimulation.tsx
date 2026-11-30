
"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  Bot,
  ShieldAlert,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  getSecurityEvents,
  recordSecurityEvent,
  type TrafficEvent,
} from "@/lib/organizer/security-store";

export default function BotTrafficSimulation() {
  const [events, setEvents] = useState<TrafficEvent[]>([]);

  useEffect(() => {
    const refreshEvents = () => {
      setEvents(getSecurityEvents());
    };

    refreshEvents();

    window.addEventListener("nibiru-security-updated", refreshEvents);
    window.addEventListener("storage", refreshEvents);

    return () => {
      window.removeEventListener("nibiru-security-updated", refreshEvents);
      window.removeEventListener("storage", refreshEvents);
    };
  }, []);

  const normalCount = events.filter(
    (event) => event.type === "normal",
  ).length;

  const suspiciousCount = events.filter(
    (event) => event.type === "suspicious",
  ).length;

  const blockedCount = events.filter(
    (event) => event.type === "blocked",
  ).length;

  const simulateTraffic = (
    type: "normal" | "suspicious" | "blocked",
  ) => {
    const sources = {
      normal: "Verified visitor",
      suspicious: "Suspicious traffic pattern",
      blocked: "Automated bot request",
    };

    recordSecurityEvent(type, sources[type]);
  };

  const metrics = [
    {
      label: "Normal traffic",
      value: normalCount,
      icon: Users,
      color: "text-primary",
    },
    {
      label: "Suspicious activity",
      value: suspiciousCount,
      icon: ShieldAlert,
      color: "text-amber-500",
    },
    {
      label: "Blocked requests",
      value: blockedCount,
      icon: ShieldCheck,
      color: "text-red-500",
    },
  ];

  return (
    <section className="space-y-5 rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-primary/10 p-3 text-primary">
          <ShieldCheck size={22} />
        </div>

        <div>
          <h2 className="text-lg font-semibold">Bot traffic simulation</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Simulate visitor traffic and suspicious activity to demonstrate
            NIBIRU security monitoring.
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div
              key={metric.label}
              className="rounded-xl border border-border p-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">
                  {metric.label}
                </p>
                <Icon size={17} className={metric.color} />
              </div>

              <p className="mt-3 text-2xl font-bold tabular-nums">
                {metric.value}
              </p>
            </div>
          );
        })}
      </div>

      <div>
        <p className="mb-3 text-sm font-medium">Generate simulated traffic</p>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => simulateTraffic("normal")}
            className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-medium transition hover:bg-secondary"
          >
            <Users size={16} />
            Normal visitor
          </button>

          <button
            type="button"
            onClick={() => simulateTraffic("suspicious")}
            className="inline-flex items-center gap-2 rounded-xl border border-amber-500/30 px-4 py-2.5 text-sm font-medium text-amber-500 transition hover:bg-amber-500/10"
          >
            <Activity size={16} />
            Suspicious traffic
          </button>

          <button
            type="button"
            onClick={() => simulateTraffic("blocked")}
            className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 px-4 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-500/10"
          >
            <Bot size={16} />
            Simulate bot block
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold">Recent security activity</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Latest simulated traffic events.
          </p>
        </div>

        {events.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border p-5 text-center text-sm text-muted-foreground">
            No security activity recorded yet.
          </p>
        ) : (
          <div className="space-y-2">
            {events.slice(0, 5).map((event) => (
              <div
                key={event.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-3"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      event.type === "normal"
                        ? "bg-primary"
                        : event.type === "suspicious"
                          ? "bg-amber-500"
                          : "bg-red-500"
                    }`}
                  />

                  <div>
                    <p className="text-sm font-medium">{event.source}</p>
                    <p className="text-xs text-muted-foreground">
                      {event.type === "normal"
                        ? "Normal"
                        : event.type === "suspicious"
                          ? "Suspicious"
                          : "Blocked"}
                    </p>
                  </div>
                </div>

                <time className="text-xs text-muted-foreground">
                  {new Date(event.timestamp).toLocaleTimeString()}
                </time>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        Demo simulation only. These events are generated locally and do not
        represent real bot detection or network-level blocking.
      </p>
    </section>
  );
}
