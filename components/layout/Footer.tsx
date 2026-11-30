
import Link from "next/link";
import { ArrowUpRight, MoveUpRight } from "lucide-react";

const footerLinks = {
  Discover: [
    { label: "Explore events", href: "/#events" },
    { label: "Festivals", href: "/#events" },
    { label: "For organizers", href: "/#organizers" },
  ],
  Platform: [
    { label: "Organizer portal", href: "/organizer/login" },
    { label: "Discover NIBIRU", href: "/" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#0c0c0c] text-white">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-[#d8ff43]/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-8 pt-16 md:px-10 md:pt-20">
        {/* Main footer */}
        <div className="grid gap-14 border-b border-white/[0.08] pb-14 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr] lg:gap-20">
          {/* Brand */}
          <div className="max-w-md">
            <Link
              href="/"
              className="inline-block text-4xl font-black tracking-[-3px]"
            >
              NIBIRU<span className="text-[#d8ff43]">.NEXTGEN</span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/45">
              Discover extraordinary events, connect with your people
              and experience moments worth remembering.
            </p>

            <Link
              href="/#events"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#d8ff43] px-6 py-3.5 text-xs font-black uppercase tracking-wide text-black transition hover:bg-white"
            >
              Find your next event
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Link groups */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#d8ff43]">
                {title}
              </h3>

              <ul className="mt-7 space-y-5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-white"
                    >
                      {link.label}
                      <MoveUpRight
                        size={13}
                        className="opacity-0 transition group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/35">
          © 2026 NIBIRU.BeachPlease! All rights reserved.
          </p>

          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/35">
            Discover. Connect. Experience.
          </p>

          <Link
            href="/"
            className="flex w-fit items-center gap-2 text-xs font-semibold text-white/50 transition hover:text-[#d8ff43]"
          >
            Back to top
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
