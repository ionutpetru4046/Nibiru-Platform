
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Heart, Quote, Star } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const stories = [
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
    quote:
      "Some of the best memories happen when you least expect them.",
    event: "Sunset Sessions",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1000&q=85",
  },
];

export default function StoriesPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#111111] text-white">
        {/* Hero */}
        <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-20 md:px-10 md:pb-24 md:pt-28">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#d8ff43]">
            <Heart size={15} />
            The NIBIRU community
          </div>

          <div className="mt-7 grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
            <h1 className="text-5xl font-black leading-[0.98] tracking-[-0.06em] md:text-7xl lg:text-8xl">
              Every event
              <br />
              has a <span className="text-[#d8ff43]">story.</span>
            </h1>

            <p className="max-w-md text-sm leading-7 text-white/50 md:text-base">
              Behind every ticket is a moment waiting to happen. Discover
              the experiences, emotions and memories that make live events
              unforgettable.
            </p>
          </div>
        </section>

        {/* Featured visual */}
        <section className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="relative min-h-[420px] overflow-hidden rounded-2xl border border-white/10 md:min-h-[560px]">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1600&q=90')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

            <div className="relative flex min-h-[420px] flex-col justify-end p-7 md:min-h-[560px] md:p-12">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d8ff43]">
                More than a moment
              </span>

              <h2 className="mt-5 max-w-3xl text-4xl font-black tracking-tight md:text-6xl">
                Made of music.
                <br />
                Made of memories.
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-white/65">
                A celebration of the moments, connections and experiences
                that bring people together.
              </p>
            </div>
          </div>
        </section>

        {/* Community stories */}
        <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
          <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d8ff43]">
                From the community
              </p>
              <h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">
                Shared experiences<span className="text-[#d8ff43]">.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-6 text-white/45">
              Every experience is different. Every memory is worth sharing.
            </p>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => (
              <article
                key={story.name}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#191919] transition-colors hover:border-[#d8ff43]/30"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                    style={{
                      backgroundImage: `url("${story.image}")`,
                    }}
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#d8ff43] backdrop-blur-md">
                    {story.category}
                  </div>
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
                    <p className="mt-1 text-xs text-white/40">
                      {story.event}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-white/35">
            Concept testimonials for the NIBIRU prototype. Not verified
            customer reviews.
          </p>
        </section>

        {/* CTA */}
        <section className="border-t border-white/10 bg-[#191919]">
          <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 px-5 py-16 md:flex-row md:items-center md:px-10 md:py-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d8ff43]">
                Your next experience
              </p>
              <h2 className="mt-4 max-w-2xl text-3xl font-black tracking-tight md:text-4xl">
                Your next unforgettable story starts here.
              </h2>
            </div>

            <Link
              href="/#events"
              className="inline-flex items-center gap-3 self-start rounded-full bg-[#d8ff43] px-6 py-4 text-sm font-bold text-black transition hover:bg-white md:self-auto"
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
