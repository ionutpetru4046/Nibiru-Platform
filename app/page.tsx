"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Clock3,
  Heart,
  Newspaper,
  Quote,
  Search,
  Sparkles,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EventSection from "@/components/events/EventSection";
import { events, type EventCategory } from "@/data/events";

const categories = ["All", "Music", "Festival", "Culture", "Nightlife"] as const;

const newsArticles = [
  {
    id: "festival-season",
    category: "Festivals",
    readTime: "5 min read",
    title: "The next generation of live festival experiences",
    excerpt:
      "Discover how music, technology and community are shaping the future of live events.",
    image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&q=85",
    featured: true,
  },
  {
    id: "live-music",
    category: "Music",
    readTime: "4 min read",
    title: "More than music. The moments that bring us together.",
    excerpt:
      "Why the best live experiences stay with us long after the final song.",
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900&q=85",
  },
  {
    id: "event-culture",
    category: "Culture",
    readTime: "6 min read",
    title: "A new chapter for event culture",
    excerpt:
      "Exploring the communities, creativity and ideas behind unforgettable experiences.",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=900&q=85",
  },
  {
    id: "nibiru-platform",
    category: "NIBIRU Updates",
    readTime: "3 min read",
    title: "Introducing a new way to experience events",
    excerpt:
      "Get to know the vision behind NIBIRU and the experience we are building.",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900&q=85",
  },
];

const communityStories = [
  {
    name: "Festival memories",
    category: "Festival experience",
    title: "Three days, thousands of memories.",
    quote:
      "The atmosphere, the music and the people made this an experience we will never forget.",
    event: "Nibiru Summer Festival",
    image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1000&q=85",
  },
  {
    name: "Live music moments",
    category: "Music experience",
    title: "When the entire crowd sings together.",
    quote:
      "There is something special about sharing your favourite music with thousands of people.",
    event: "Electric Nights",
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1000&q=85",
  },
  {
    name: "Summer nights",
    category: "Community",
    title: "The moments between the performances.",
    quote: "Some of the best memories happen when you least expect them.",
    event: "Sunset Sessions",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1000&q=85",
  },
];

const journalArticles = [
  {
    category: "Festival Guides",
    date: "December 2026",
    readTime: "7 min read",
    title: "The ultimate guide to your next festival experience",
    excerpt:
      "From planning your journey to finding your place in the crowd, discover how to make every festival moment count.",
    image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&q=85",
    slug: "ultimate-festival-guide",
  },
  {
    category: "Event Essentials",
    date: "December 2026",
    readTime: "5 min read",
    title: "Everything you need for a perfect event day",
    excerpt:
      "A practical guide to preparing for an unforgettable live experience.",
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900&q=85",
    slug: "perfect-event-day",
  },
  {
    category: "Music & Culture",
    date: "December 2026",
    readTime: "6 min read",
    title: "Why live music brings people together",
    excerpt:
      "The energy, the connection and the shared moments that make live music special.",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=900&q=85",
    slug: "power-of-live-music",
  },
];

export default function Home() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFestivalImage, setActiveFestivalImage] = useState(0);

  const slideshowImages = useMemo(
    () => events.map((event) => event.image).filter((image) => image.trim()),
    []
  );

  const nextImageIndex =
    slideshowImages.length > 0
      ? (activeFestivalImage + 1) % slideshowImages.length
      : 0;

  useEffect(() => {
    if (slideshowImages.length <= 1) return;
    const image = new Image();
    image.src = slideshowImages[nextImageIndex];
  }, [nextImageIndex, slideshowImages]);

  useEffect(() => {
    if (slideshowImages.length <= 1) return;
    const interval = window.setInterval(() => {
      setActiveFestivalImage((current) => (current + 1) % slideshowImages.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, [slideshowImages.length]);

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

  const featuredNews = newsArticles[0];
  const latestNews = newsArticles.slice(1);
  const featuredJournal = journalArticles[0];

  return (
    <main className="min-h-screen bg-[#111111] text-white">
      <Navbar />

      {/* Discover / Hero */}
      <section id="discover" className="relative w-full scroll-mt-20">
        <div className="relative min-h-[650px] w-full overflow-hidden bg-[#202020] md:min-h-[850px] lg:min-h-[calc(100vh-72px)]">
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
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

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
              DISCOVER EVENTS <ArrowUpRight size={18} />
            </a>
            <div className="mt-14 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-white/50">
              <ArrowDown size={16} /> SCROLL TO EXPLORE
            </div>
          </div>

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

      {/* Festivals */}
      <section
        id="events"
        className="mx-auto max-w-[1440px] scroll-mt-24 px-5 pt-20 md:px-10"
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
              The moments you don&apos;t want to miss.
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

      <EventSection
        events={filteredEvents}
        title="Events worth experiencing."
        subtitle={`${filteredEvents.length} experiences to discover`}
      />

      {/* News */}
      <section
        id="news"
        className="scroll-mt-24 border-t border-white/10 px-5 py-20 md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#d8ff43]">
            <Newspaper size={15} /> THE NIBIRU EDITORIAL
          </div>
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="max-w-3xl text-4xl font-black tracking-[-0.06em] md:text-6xl">
              Stories that <span className="text-[#d8ff43]">move culture.</span>
            </h2>
            <p className="max-w-md text-sm leading-7 text-white/50 md:text-base">
              The latest stories, ideas and perspectives from the world of
              festivals, music and unforgettable live experiences.
            </p>
          </div>

          <Link
            href="/stories"
            className="group relative block min-h-[390px] overflow-hidden rounded-2xl border border-white/10 bg-[#1b1b1b] md:min-h-[500px]"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.03]"
              style={{ backgroundImage: `url("${featuredNews.image}")` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
            <div className="relative flex min-h-[390px] flex-col justify-end p-6 md:min-h-[500px] md:p-12">
              <div className="mb-5 flex items-center gap-3">
                <span className="rounded-full bg-[#d8ff43] px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-black">
                  Featured story
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-white/70">
                  {featuredNews.category}
                </span>
              </div>
              <h3 className="max-w-3xl text-3xl font-black tracking-tight md:text-5xl lg:text-6xl">
                {featuredNews.title}
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/65 md:text-base">
                {featuredNews.excerpt}
              </p>
              <span className="mt-7 flex items-center gap-3 text-sm font-bold text-[#d8ff43]">
                Explore the story <ArrowUpRight size={18} />
              </span>
            </div>
          </Link>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {latestNews.map((article) => (
              <article key={article.id} className="group">
                <Link href="/stories" className="block">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#1b1b1b]">
                    <div
                      className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url("${article.image}")` }}
                    />
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d8ff43]">
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-[11px] text-white/40">
                      <Clock3 size={12} /> {article.readTime}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold leading-snug transition-colors group-hover:text-[#d8ff43] md:text-2xl">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-white/50">
                    {article.excerpt}
                  </p>
                  <span className="mt-5 flex items-center gap-2 text-xs font-bold text-white/70 group-hover:text-[#d8ff43]">
                    Read story <ArrowRight size={14} />
                  </span>
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white transition hover:border-[#d8ff43] hover:text-[#d8ff43]"
            >
              Explore all news <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stories */}
      <section
        id="stories"
        className="scroll-mt-24 border-t border-white/10 bg-[#151515] px-5 py-20 md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-7 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#d8ff43]">
            <Heart size={15} /> THE NIBIRU COMMUNITY
          </div>
          <div className="mb-10 grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
            <h2 className="text-4xl font-black leading-[0.98] tracking-[-0.06em] md:text-6xl lg:text-7xl">
              Every event has a <span className="text-[#d8ff43]">story.</span>
            </h2>
            <p className="max-w-md text-sm leading-7 text-white/50 md:text-base">
              Behind every ticket is a moment waiting to happen. Discover the
              experiences, emotions and memories that make live events
              unforgettable.
            </p>
          </div>

          <div className="relative mb-10 min-h-[340px] overflow-hidden rounded-2xl border border-white/10 md:min-h-[460px]">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1600&q=90')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
            <div className="relative flex min-h-[340px] flex-col justify-end p-7 md:min-h-[460px] md:p-12">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d8ff43]">
                More than a moment
              </span>
              <h3 className="mt-5 max-w-3xl text-4xl font-black tracking-tight md:text-6xl">
                Made of music. Made of memories.
              </h3>
              <p className="mt-5 max-w-lg text-sm leading-7 text-white/65">
                A celebration of the moments, connections and experiences that
                bring people together.
              </p>
            </div>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {communityStories.map((story) => (
              <article
                key={story.name}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#191919] transition-colors hover:border-[#d8ff43]/30"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                    style={{ backgroundImage: `url("${story.image}")` }}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#d8ff43] backdrop-blur-md">
                    {story.category}
                  </span>
                </div>
                <div className="p-6 md:p-7">
                  <Quote size={25} className="text-[#d8ff43]" />
                  <h3 className="mt-5 text-2xl font-bold leading-snug">
                    {story.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/55">
                    “{story.quote}”
                  </p>
                  <div className="mt-7 border-t border-white/10 pt-5">
                    <p className="text-xs font-bold text-white/80">
                      {story.name}
                    </p>
                    <p className="mt-1 text-xs text-white/40">{story.event}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-7 text-center text-xs text-white/35">
            Concept testimonials for the NIBIRU prototype. Not verified
            customer reviews.
          </p>
          <div className="mt-9 text-center">
            <Link
              href="/stories"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white transition hover:border-[#d8ff43] hover:text-[#d8ff43]"
            >
              Discover all stories <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Journal */}
      <section
        id="journal"
        className="scroll-mt-24 border-t border-white/10 px-5 py-20 md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#d8ff43]">
            <BookOpen size={15} /> THE NIBIRU.NEXTGENERATION JOURNAL
          </div>
          <div className="mb-10 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <h2 className="text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              Stories behind <span className="text-[#d8ff43]">every experience.</span>
            </h2>
            <p className="max-w-lg text-sm leading-8 text-white/55 md:text-base">
              Your guide to festivals, live music and the culture of
              experiencing things together. Discover ideas, inspiration and
              stories worth sharing.
            </p>
          </div>

          <div className="group grid overflow-hidden rounded-2xl border border-white/10 bg-[#191919] lg:grid-cols-2">
            <Link
              href={`/journal/${featuredJournal.slug}`}
              className="relative block min-h-[260px] overflow-hidden md:min-h-[380px]"
            >
              <img
                src={featuredJournal.image}
                alt="Festival crowd enjoying a live music performance"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </Link>
            <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">
              <span className="mb-6 w-fit rounded-full border border-[#d8ff43]/30 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[#d8ff43]">
                {featuredJournal.category}
              </span>
              <h3 className="max-w-xl text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                {featuredJournal.title}
              </h3>
              <p className="mt-5 max-w-lg text-sm leading-7 text-white/50">
                {featuredJournal.excerpt}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5 text-xs text-white/40">
                <span className="flex items-center gap-2">
                  <CalendarDays size={14} /> {featuredJournal.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock3 size={14} /> {featuredJournal.readTime}
                </span>
              </div>
              <Link
                href={`/journal/${featuredJournal.slug}`}
                className="mt-8 flex items-center gap-3 text-sm font-bold text-[#d8ff43]"
              >
                Read the story <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {journalArticles.slice(1).map((article) => (
              <Link
                key={article.slug}
                href={`/journal/${article.slug}`}
                className="group"
              >
                <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-xl bg-[#1b1b1b]">
                  <img
                    src={article.image}
                    alt=""
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-black/70 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[#d8ff43] backdrop-blur">
                    {article.category}
                  </span>
                </div>
                <div className="mb-3 flex items-center gap-4 text-[11px] text-white/35">
                  <span>{article.date}</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="text-xl font-bold leading-snug transition group-hover:text-[#d8ff43] md:text-2xl">
                  {article.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/45">
                  {article.excerpt}
                </p>
                <span className="mt-5 flex items-center gap-2 text-xs font-bold text-white/70 group-hover:text-[#d8ff43]">
                  Read article <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white transition hover:border-[#d8ff43] hover:text-[#d8ff43]"
            >
              Explore the journal <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* For organizers */}
      <section
        id="organizers"
        className="scroll-mt-24 mx-auto max-w-[1440px] px-5 pb-24 pt-10 md:px-10"
      >
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#1b1b1b] p-8 md:p-14">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#d8ff43]/10 blur-[100px]" />
          <div className="relative z-10 max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#d8ff43]">
              FOR EVENT ORGANIZERS
            </p>
            <h2 className="text-4xl font-black tracking-[-2px] text-white md:text-6xl">
              Your event.<br />Your platform.<br />
              <span className="text-[#d8ff43]">Your rules.</span>
            </h2>
            <p className="mt-6 max-w-lg leading-7 text-white/50">
              Take control of ticket sales, understand your audience and create
              experiences that bring people together.
            </p>
            <Link
              href="/organizer/login"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-4 text-sm font-bold text-white transition hover:border-[#d8ff43] hover:text-[#d8ff43]"
            >
              Open Organizer Portal <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
