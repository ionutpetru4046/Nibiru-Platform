import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Newspaper,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const articles = [
  {
    id: "festival-season",
    category: "Festivals",
    date: "Coming soon",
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
    date: "Coming soon",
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
    date: "Coming soon",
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
    date: "Coming soon",
    readTime: "3 min read",
    title: "Introducing a new way to experience events",
    excerpt:
      "Get to know the vision behind NIBIRU and the experience we are building.",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900&q=85",
  },
];

const categories = [
  "All stories",
  "Festivals",
  "Music",
  "Culture",
  "NIBIRU Updates",
];

export default function NewsPage() {
  const featuredArticle = articles[0];
  const latestArticles = articles.slice(1);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#111111] text-white">
        {/* Editorial heading */}
        <section className="mx-auto max-w-[1440px] px-5 pb-12 pt-16 md:px-10 md:pb-16 md:pt-24">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#d8ff43]">
            <Newspaper size={15} />
            The NIBIRU editorial
          </div>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="max-w-4xl text-5xl font-black tracking-[-0.06em] md:text-7xl lg:text-8xl">
                Stories that
                <br />
                <span className="text-[#d8ff43]">move culture.</span>
              </h1>
            </div>

            <p className="max-w-md text-sm leading-7 text-white/50 md:text-base">
              The latest stories, ideas and perspectives from the world of
              festivals, music and unforgettable live experiences.
            </p>
          </div>
        </section>

        {/* Featured article */}
        <section className="mx-auto max-w-[1440px] px-5 md:px-10">
          <Link
            href="/stories"
            className="group relative block min-h-[440px] overflow-hidden rounded-2xl border border-white/10 bg-[#1b1b1b] md:min-h-[560px]"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.03]"
              style={{
                backgroundImage: `url("${featuredArticle.image}")`,
              }}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />

            <div className="relative flex min-h-[440px] flex-col justify-end p-6 md:min-h-[560px] md:p-12">
              <div className="mb-5 flex items-center gap-3">
                <span className="rounded-full bg-[#d8ff43] px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-black">
                  Featured story
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-white/70">
                  {featuredArticle.category}
                </span>
              </div>

              <h2 className="max-w-3xl text-3xl font-black tracking-tight md:text-5xl lg:text-6xl">
                {featuredArticle.title}
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/65 md:text-base">
                {featuredArticle.excerpt}
              </p>

              <div className="mt-7 flex items-center gap-3 text-sm font-bold text-[#d8ff43]">
                Explore the story
                <ArrowUpRight size={18} />
              </div>
            </div>
          </Link>
        </section>

        {/* Latest stories */}
        <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
          <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d8ff43]">
                Stay in the loop
              </p>
              <h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">
                Latest stories<span className="text-[#d8ff43]">.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-6 text-white/45">
              A closer look at the people, places and ideas behind live
              entertainment.
            </p>
          </div>

          {/* Category navigation */}
          <div className="mt-8 flex gap-2 overflow-x-auto pb-3">
            {categories.map((category, index) => (
              <span
                key={category}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-xs font-semibold ${
                  index === 0
                    ? "border-[#d8ff43] bg-[#d8ff43] text-black"
                    : "border-white/10 text-white/55"
                }`}
              >
                {category}
              </span>
            ))}
          </div>

          {/* Article grid */}
          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {latestArticles.map((article) => (
              <article key={article.id} className="group">
                <Link href="/stories" className="block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#1b1b1b]">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{
                        backgroundImage: `url("${article.image}")`,
                      }}
                    />
                    <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/0" />
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d8ff43]">
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-[11px] text-white/40">
                      <Clock3 size={12} />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold leading-snug transition-colors group-hover:text-[#d8ff43] md:text-2xl">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-white/50">
                    {article.excerpt}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-xs font-bold text-white/70 transition-colors group-hover:text-[#d8ff43]">
                    Read story
                    <ArrowRight size={14} />
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Editorial closing */}
        <section className="border-t border-white/10 bg-[#191919]">
          <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 px-5 py-14 md:flex-row md:items-center md:px-10 md:py-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d8ff43]">
                NIBIRU perspective
              </p>
              <h2 className="mt-4 max-w-2xl text-3xl font-black tracking-tight md:text-4xl">
                Great experiences deserve great stories.
              </h2>
            </div>

            <Link
              href="/stories"
              className="inline-flex items-center gap-3 self-start rounded-full bg-[#d8ff43] px-6 py-4 text-sm font-bold text-black transition hover:bg-white md:self-auto"
            >
              Discover NIBIRU Stories
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
