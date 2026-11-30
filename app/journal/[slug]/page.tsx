
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Clock3,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  getJournalArticle,
  journalArticles,
} from "@/data/journal";

type JournalArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return journalArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: JournalArticlePageProps) {
  const { slug } = await params;
  const article = getJournalArticle(slug);

  if (!article) {
    return { title: "Article not found | NIBIRU Journal" };
  }

  return {
    title: `${article.title} | NIBIRU Journal`,
    description: article.excerpt,
  };
}

export default async function JournalArticlePage({
  params,
}: JournalArticlePageProps) {
  const { slug } = await params;
  const article = getJournalArticle(slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#111111] text-white">
        <article>
          <div className="mx-auto max-w-[1100px] px-6 pb-12 pt-16 md:px-12">
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#d8ff43]"
            >
              <ArrowLeft size={16} />
              Back to Journal
            </Link>

            <div className="mt-12">
              <span className="rounded-full border border-[#d8ff43]/30 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[#d8ff43]">
                {article.category}
              </span>

              <h1 className="mt-8 max-w-5xl text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl lg:text-7xl">
                {article.title}
              </h1>

              <p className="mt-7 max-w-3xl text-lg leading-8 text-white/55">
                {article.excerpt}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-white/40">
                <span className="flex items-center gap-2">
                  <CalendarDays size={15} />
                  {article.date}
                </span>

                <span className="flex items-center gap-2">
                  <Clock3 size={15} />
                  {article.readTime}
                </span>
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-[1400px] px-6 md:px-12">
            <div className="relative aspect-[16/9] max-h-[650px] overflow-hidden rounded-2xl bg-[#1b1b1b]">
              <img
                src={article.image}
                alt={article.imageAlt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>

          <div className="mx-auto max-w-[760px] px-6 py-16 md:py-24">
            <p className="mb-14 text-xl leading-9 text-white/75 md:text-2xl md:leading-10">
              {article.introduction}
            </p>

            <div className="space-y-14">
              {article.sections.map((section, index) => (
                <section key={section.heading}>
                  <div className="mb-5 flex items-center gap-4">
                    <span className="text-xs font-bold tracking-widest text-[#d8ff43]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="h-px flex-1 bg-white/10" />
                  </div>

                  <h2 className="mb-6 text-2xl font-bold md:text-3xl">
                    {section.heading}
                  </h2>

                  <div className="space-y-5">
                    {section.paragraphs.map((paragraph, paragraphIndex) => (
                      <p
                        key={paragraphIndex}
                        className="text-base leading-8 text-white/55"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-20 border-t border-white/10 pt-8">
              <Link
                href="/journal"
                className="inline-flex items-center gap-3 text-sm font-bold text-[#d8ff43] transition hover:gap-5"
              >
                Explore more stories
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
