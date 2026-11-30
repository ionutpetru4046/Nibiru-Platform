
"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUpRight, Search, Sparkles } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EventSection from "@/components/events/EventSection";
import { events, type EventCategory } from "@/data/events";

const categories = ["All", "Music", "Festival", "Culture", "Nightlife"] as const;

export default function Home() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");

  const [searchQuery, setSearchQuery] = useState("");
  const [activeFestivalImage, setActiveFestivalImage] = useState(0);

  // All event images, not only Festival category.
  const slideshowImages = useMemo(
    () => events.map((event) => event.image).filter((image) => image.trim()),
    []
  );

  const nextImageIndex =
    slideshowImages.length > 0
      ? (activeFestivalImage + 1) % slideshowImages.length
      : 0;

  // Preload the next image so it is ready before the transition.
  useEffect(() => {
    if (slideshowImages.length <= 1) return;

    const image = new Image();
    image.src = slideshowImages[nextImageIndex];
  }, [nextImageIndex, slideshowImages]);

  // Advance the background every 5 seconds.
  useEffect(() => {
    if (slideshowImages.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveFestivalImage((current) => {
        return (current + 1) % slideshowImages.length;
      });
    }, 5000);

    return () => window.clearInterval(interval);
  }, [slideshowImages.length]);

  // Filter events for the main discovery section.
  const filteredEvents = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return events.filter((event) => {
      const matchesCategory =
        activeCategory === "All" ||
        event.category === (activeCategory as EventCategory);

      const matchesSearch =
        !query ||
        event.title.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query) ||
        event.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-[#111111]">
      <Navbar />

      {/* Full-screen Hero with automatic background slideshow */}
      <section className="relative w-full">
        <div className="relative min-h-[650px] w-full overflow-hidden bg-[#202020] md:min-h-[850px] lg:min-h-[calc(100vh-72px)]">

          {/* Background images */}
          <div className="absolute inset-0 overflow-hidden bg-[#202020]">
            {slideshowImages.map((image, index) => (
              <div
                key={`${image}-${index}`}
                className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out"
                style={{
                  backgroundImage: `url("${image}")`,
                  opacity: index === activeFestivalImage ? 0.55 : 0,
                }}
                aria-hidden="true"
              />
            ))}
          </div>

          {/* Background overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

          {/* Hero content */}
          <div className="relative z-10 flex min-h-[650px] flex-col justify-center px-7 py-16 md:min-h-[850px] md:px-16 lg:min-h-[calc(100vh-72px)] lg:px-20">
            <div className="mb-8 flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
              <Sparkles size={14} className="text-[#d8ff43]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                Your world. Your events.
              </span>
            </div>

            <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-[-2px] text-white md:text-7xl lg:text-8xl">
              FIND YOUR
              <br />
              NEXT <span className="text-[#d8ff43]">MOMENT.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-7 text-white/65 md:text-lg">
              Discover extraordinary festivals, live music and experiences.
              Find your people. Feel the moment.
            </p>

            <a
              href="#events"
              className="mt-9 flex w-fit items-center gap-3 rounded-full bg-[#d8ff43] px-7 py-4 text-sm font-black text-black transition hover:bg-white"
            >
              DISCOVER EVENTS
              <ArrowUpRight size={18} />
            </a>

            <div className="mt-14 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-white/50">
              <ArrowDown size={16} />
              SCROLL TO EXPLORE
            </div>
          </div>

          {/* Hero indicator */}
          <div className="absolute bottom-8 right-8 hidden text-right md:block">
            <p className="text-4xl font-black text-white">
              {String(activeFestivalImage + 1).padStart(2, "0")}
            </p>
            <p className="mt-1 text-[10px] tracking-[0.2em] text-white/50">
              DISCOVER MORE
            </p>
          </div>
        </div>
      </section>

      {/* Event Discovery */}
      <section
        id="events"
        className="mx-auto max-w-[1440px] px-5 pt-20 md:px-10"
      >
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#d8ff43]">
              EXPLORE YOUR WORLD
            </p>

            <h2 className="text-3xl font-black tracking-[-1.5px] text-white md:text-5xl">
              Discover experiences.
            </h2>

            <p className="mt-3 text-sm text-white/45">
              The moments you don't want to miss.
            </p>
          </div>

          <div className="relative w-full lg:max-w-sm">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search events or locations..."
              aria-label="Search events or locations"
              className="h-13 w-full rounded-full border border-white/10 bg-[#1b1b1b] pl-12 pr-5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#d8ff43]/60"
            />
          </div>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-5 py-2.5 text-xs font-bold transition ${
                  isActive
                    ? "border-[#d8ff43] bg-[#d8ff43] text-black"
                    : "border-white/10 bg-[#1b1b1b] text-white/55 hover:border-white/30 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main events slider */}
      <EventSection
        events={filteredEvents}
        title="Events worth experiencing."
        subtitle={`${filteredEvents.length} experiences to discover`}
      />

      {/* Featured organizer section */}
      <section
        id="organizers"
        className="mx-auto max-w-[1440px] px-5 pb-24 md:px-10"
      >
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#1b1b1b] p-8 md:p-14">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#d8ff43]/10 blur-[100px]" />

          <div className="relative z-10 max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#d8ff43]">
              FOR EVENT ORGANIZERS
            </p>

            <h2 className="text-4xl font-black tracking-[-2px] text-white md:text-6xl">
              Your event.
              <br />
              Your platform.
              <br />
              <span className="text-[#d8ff43]">Your rules.</span>
            </h2>

            <p className="mt-6 max-w-lg leading-7 text-white/50">
              Take control of ticket sales, understand your audience and
              create experiences that bring people together.
            </p>

            <a
              href="mailto:organizers@nibirunextgen.example"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-4 text-sm font-bold text-white transition hover:border-[#d8ff43] hover:text-[#d8ff43]"
            >
              Become an organizer
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
