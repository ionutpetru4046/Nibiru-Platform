
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  BookOpen,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const articles = [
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

const categories = [
  "All articles",
  "Festival Guides",
  "Event Essentials",
  "Music & Culture",
  "Behind NIBIRU.NEXTGEN",
];

export default function JournalPage() {
  const featured = articles[0];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#111111] text-white">
        <section className="border-b border-white/10 px-6 pb-16 pt-20 md:px-12 lg:px-20">
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#d8ff43]">
              <BookOpen size={15} />
              The NIBIRU.NEXTGENERATION Journal
            </div>

            <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
              <div>
                <h1 className="max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
                  Stories behind
                  <span className="text-[#d8ff43]"> every experience.</span>
                </h1>
              </div>

              <p className="max-w-lg text-base leading-8 text-white/55 md:text-lg">
                Your guide to festivals, live music and the culture of
                experiencing things together. Discover ideas, inspiration and
                stories worth sharing.
              </p>
            </div>

            <div className="mt-12 flex flex-wrap gap-3">
              {categories.map((category, index) => (
                <span
                  key={category}
                  className={`rounded-full border px-5 py-2.5 text-xs font-semibold transition ${
                    index === 0
                      ? "border-[#d8ff43] bg-[#d8ff43] text-black"
                      : "border-white/10 text-white/55"
                  }`}
                >
                  {category}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-16 md:px-12 lg:px-20">
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#d8ff43]">
                  Editor&apos;s pick
                </p>
                <h2 className="text-2xl font-bold md:text-3xl">
                  Featured story
                </h2>
              </div>
              <span className="hidden text-xs uppercase tracking-widest text-white/35 sm:block">
                01 / 03
              </span>
            </div>

            <Link
              href={`/journal/${featured.slug}`}
              className="group grid overflow-hidden rounded-2xl border border-white/10 bg-[#191919] lg:grid-cols-2"
            >
              <div className="relative min-h-[280px] overflow-hidden md:min-h-[420px]">
                <img
                  src={featured.image}
                  alt="Festival crowd enjoying a live music performance"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
                <span className="mb-6 w-fit rounded-full border border-[#d8ff43]/30 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[#d8ff43]">
                  {featured.category}
                </span>

                <h3 className="max-w-xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                  {featured.title}
                </h3>

                <p className="mt-6 max-w-lg text-sm leading-7 text-white/50 md:text-base">
                  {featured.excerpt}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5 text-xs text-white/40">
                  <span className="flex items-center gap-2">
                    <CalendarDays size={14} />
                    {featured.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock3 size={14} />
                    {featured.readTime}
                  </span>
                </div>

                <div className="mt-10 flex items-center gap-3 text-sm font-bold text-[#d8ff43]">
                  Read the story
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </Link>
          </div>
        </section>

        <section className="px-6 pb-24 md:px-12 lg:px-20">
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-10 flex items-end justify-between">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#d8ff43]">
                  Fresh perspectives
                </p>
                <h2 className="text-3xl font-bold md:text-4xl">
                  Latest articles
                </h2>
              </div>
              <span className="hidden text-sm text-white/40 sm:block">
                Explore the journal
              </span>
            </div>

            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {articles.slice(1).map((article) => (
                <Link
                  key={article.slug}
                  href={`/journal/${article.slug}`}
                  className="group"
                >
                  <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-xl bg-[#1b1b1b]">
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

                  <div className="mt-6 flex items-center gap-2 text-xs font-bold text-white/70 group-hover:text-[#d8ff43]">
                    Read article
                    <ArrowRight size={15} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 px-6 py-20 md:px-12 lg:px-20">
          <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 rounded-2xl bg-[#d8ff43] p-8 text-black md:flex-row md:items-center md:p-14">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em]">
                Stay in the loop
              </p>
              <h2 className="max-w-2xl text-3xl font-bold leading-tight md:text-5xl">
                Your next experience starts here.
              </h2>
            </div>

            <Link
              href="/#events"
              className="inline-flex items-center gap-3 rounded-full bg-black px-7 py-4 text-sm font-bold text-white transition hover:bg-black/80"
            >
              Explore events
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
