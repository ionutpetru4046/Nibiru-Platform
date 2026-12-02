
import {
    ArrowDownRight,
    ArrowUpRight,
    CalendarDays,
    CheckCircle2,
    Clock3,
    Ticket,
    Users,
    Wallet,
  } from "lucide-react";
  import { connection } from "next/server";
  
  import {
    organizerStats,
    organizerEvents,
    recentActivity,
  } from "@/data/organizer";
  
  const icons = [Wallet, Ticket, CalendarDays, Users];
  
  export default async function OrganizerOverview() {
    await connection();
  
    const currentDate = new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "Europe/Dublin",
    }).format(new Date());

    return (
      <div className="space-y-10">
        <section className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">
              {currentDate}
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              Overview
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Monitor your events, ticket sales and platform activity.
            </p>
          </div>
  
          <div className="rounded-lg border border-border px-4 py-2 text-sm text-muted-foreground">
            Last 30 days
          </div>
        </section>
  
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {organizerStats.map((stat, index) => {
            const Icon = icons[index];
  
            return (
              <article
                key={stat.label}
                className="rounded-xl border border-border bg-card p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                  <Icon size={18} className="text-muted-foreground" />
                </div>
  
                <p className="mt-5 text-3xl font-semibold tracking-tight">
                  {stat.value}
                </p>
  
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                  <span className="flex items-center gap-1 font-medium text-primary">
                    <ArrowUpRight size={14} />
                    {stat.change}
                  </span>
                  <span className="text-muted-foreground">
                    {stat.description}
                  </span>
                </div>
              </article>
            );
          })}
        </section>
  
        <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border p-5">
              <div>
                <h2 className="font-semibold">Active events</h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  Performance of your current events
                </p>
              </div>
              <CalendarDays size={18} className="text-muted-foreground" />
            </div>
  
            <div className="divide-y divide-border">
              {organizerEvents.map((event) => {
                const percentage = Math.round(
                  (event.sold / event.capacity) * 100,
                );
  
                return (
                  <div key={event.id} className="space-y-4 p-5">
                    <div className="flex flex-wrap justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-semibold">
                          {event.name}
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {event.date} · {event.location}
                        </p>
                      </div>
  
                      <span className="h-fit rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-primary">
                        {event.status}
                      </span>
                    </div>
  
                    <div>
                      <div className="mb-2 flex justify-between text-xs">
                        <span className="text-muted-foreground">
                          {event.sold.toLocaleString()} /{" "}
                          {event.capacity.toLocaleString()} tickets sold
                        </span>
                        <span className="font-medium">{percentage}%</span>
                      </div>
  
                      <div className="h-2 overflow-hidden rounded-full bg-secondary">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
  
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Revenue</span>
                      <span className="font-semibold">{event.revenue}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
  
          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border p-5">
              <h2 className="font-semibold">Recent activity</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Latest organizer and ticket activity
              </p>
            </div>
  
            <div className="divide-y divide-border">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex gap-3 p-5">
                  <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary">
                    {activity.amount ? (
                      <CheckCircle2 size={17} className="text-primary" />
                    ) : (
                      <Clock3 size={17} className="text-muted-foreground" />
                    )}
                  </div>
  
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap justify-between gap-2">
                      <p className="text-sm font-medium">
                        {activity.title}
                      </p>
                      {activity.amount && (
                        <span className="text-xs font-medium text-primary">
                          {activity.amount}
                        </span>
                      )}
                    </div>
  
                    <p className="mt-1 text-xs text-muted-foreground">
                      {activity.description}
                    </p>
  
                    <p className="mt-2 text-[11px] text-muted-foreground">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }
  