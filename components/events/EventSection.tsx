
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import EventCard from "./EventCard";
import type { Event } from "@/data/events";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

type EventSectionProps = {
  events: Event[];
  title?: string;
  subtitle?: string;
};

export default function EventSection({
  events,
  title = "Events worth experiencing.",
  subtitle = "Discover what's happening next.",
}: EventSectionProps) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const scrollNext = useCallback(() => {
    const slider = sliderRef.current;

    if (!slider || events.length <= 1) return;

    const firstCard = slider.firstElementChild as HTMLElement | null;

    if (!firstCard) return;

    const step = firstCard.getBoundingClientRect().width + 20;
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    if (slider.scrollLeft >= maxScroll - 8) {
      slider.scrollTo({
        left: 0,
        behavior: "smooth",
      });
    } else {
      slider.scrollBy({
        left: step,
        behavior: "smooth",
      });
    }
  }, [events.length]);

  const scrollPrevious = useCallback(() => {
    const slider = sliderRef.current;

    if (!slider || events.length <= 1) return;

    const firstCard = slider.firstElementChild as HTMLElement | null;

    if (!firstCard) return;

    const step = firstCard.getBoundingClientRect().width + 20;
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    if (slider.scrollLeft <= 8) {
      slider.scrollTo({
        left: maxScroll,
        behavior: "smooth",
      });
    } else {
      slider.scrollBy({
        left: -step,
        behavior: "smooth",
      });
    }
  }, [events.length]);

  // Reset the carousel when search or category filters change.
  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft = 0;
    }

    setActiveIndex(0);
  }, [events]);

  // Automatically advance the carousel every 4.5 seconds.
  // Automatically advance to the next event every 5 seconds.
useEffect(() => {
  if (events.length <= 1 || isPaused || isHovered) return;

  const interval = window.setInterval(() => {
    scrollNext();
  }, 5000);

  return () => window.clearInterval(interval);
}, [events.length, isPaused, isHovered, scrollNext]);

  function handleScroll() {
    const slider = sliderRef.current;

    if (!slider) return;

    const firstCard = slider.firstElementChild as HTMLElement | null;

    if (!firstCard) return;

    const step = firstCard.getBoundingClientRect().width + 20;

    if (step <= 0) return;

    const index = Math.round(slider.scrollLeft / step);

    setActiveIndex(Math.min(index, events.length - 1));
  }

  return (
    <section
      id="events"
      className="mx-auto max-w-[1440px] px-5 py-20 md:px-10"
    >
      <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#d8ff43]">
            THE NIBIRU.NEXTGENERATION EDITION
          </p>

          <h2 className="max-w-xl text-3xl font-black tracking-[-1.5px] text-white md:text-5xl">
            {title}
          </h2>

          <p className="mt-3 text-sm text-white/45">
            {subtitle}
          </p>
        </div>

        <a
          href="#events"
          className="flex items-center gap-2 text-sm font-semibold text-[#d8ff43] transition hover:gap-4"
        >
          Explore all events
          <ArrowUpRight size={17} />
        </a>
      </div>

      {events.length > 0 ? (
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            role="region"
            aria-label="Discover events carousel"
            aria-roledescription="carousel"
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {events.map((event) => (
              <div
                key={event.id}
                className="w-[85%] shrink-0 snap-start sm:w-[48%] lg:w-[calc((100%-2.5rem)/3)]"
              >
                <EventCard event={event} />
              </div>
            ))}
          </div>

          {events.length > 1 && (
            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={scrollPrevious}
                  aria-label="Previous events"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#1b1b1b] text-white transition hover:border-[#d8ff43] hover:text-[#d8ff43]"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  type="button"
                  onClick={scrollNext}
                  aria-label="Next events"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#1b1b1b] text-white transition hover:border-[#d8ff43] hover:text-[#d8ff43]"
                >
                  <ChevronRight size={20} />
                </button>

                <button
                  type="button"
                  onClick={() => setIsPaused((previous) => !previous)}
                  aria-label={
                    isPaused ? "Resume autoplay" : "Pause autoplay"
                  }
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#1b1b1b] text-white/60 transition hover:border-[#d8ff43] hover:text-[#d8ff43]"
                >
                  {isPaused ? <Play size={16} /> : <Pause size={16} />}
                </button>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold tabular-nums text-white/50">
                  {String(activeIndex + 1).padStart(2, "0")}
                  <span className="mx-1.5 text-white/20">/</span>
                  {String(events.length).padStart(2, "0")}
                </span>

                <div className="h-1 w-20 overflow-hidden rounded-full bg-white/10 sm:w-28">
                  <div
                    className="h-full rounded-full bg-[#d8ff43] transition-all duration-300"
                    style={{
                      width: `${((activeIndex + 1) / events.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] px-6 py-16 text-center">
          <p className="text-lg font-semibold text-white">
            No events found.
          </p>

          <p className="mt-2 text-sm text-white/45">
            Try another search or category.
          </p>
        </div>
      )}
    </section>
  );
}
