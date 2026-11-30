
"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, Ticket, X } from "lucide-react";
import Link from "next/link";

const navigation = [
  { label: "Discover", href: "/" },
  { label: "Festivals", href: "/#events" },
  { label: "News", href: "/news" },
  { label: "Stories", href: "/stories" },
  { label: "Journal", href: "/journal" },
  { label: "For organizers", href: "/#organizers" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#111111]/95 backdrop-blur-xl">
      <nav
        className="relative mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-10"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <Link
          href="/"
          onClick={closeMenu}
          className="shrink-0 text-2xl font-black tracking-[-1.8px] transition-opacity hover:opacity-80 md:text-3xl"
          aria-label="NIBIRU homepage"
        >
          Nibiru<span className="text-[#d8ff43]">.NextGen</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-5 xl:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group relative whitespace-nowrap py-2 text-[13px] font-medium text-white/60 transition-colors duration-200 hover:text-white"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[#d8ff43] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Desktop account actions */}
        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <Link
            href="/account/tickets"
            className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-3 text-sm font-semibold text-white/80 transition-all hover:border-[#d8ff43]/60 hover:text-[#d8ff43]"
          >
            <Ticket size={16} />
            My Tickets
          </Link>

          <Link
            href="/login"
            className="rounded-full px-3 py-3 text-sm font-semibold text-white/70 transition-colors hover:text-[#d8ff43]"
          >
            Log in
          </Link>

          <Link
            href="/signup"
            className="flex items-center gap-2 rounded-full bg-[#d8ff43] px-5 py-3 text-xs font-bold text-black transition-all duration-200 hover:bg-white hover:shadow-[0_0_24px_rgba(216,255,67,0.15)]"
          >
            Sign up
            <ArrowUpRight size={15} />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="flex items-center justify-center rounded-full border border-white/10 p-3 text-white transition hover:border-[#d8ff43]/50 hover:text-[#d8ff43] xl:hidden"
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        {/* Mobile navigation */}
        <div
          id="mobile-navigation"
          aria-hidden={!isOpen}
          className={`absolute left-0 right-0 top-full overflow-hidden border-b border-white/[0.08] bg-[#111111] transition-all duration-300 ease-in-out xl:hidden ${
            isOpen
              ? "visible max-h-[700px] opacity-100"
              : "invisible max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-1 px-5 py-5 md:px-10">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                tabIndex={isOpen ? 0 : -1}
                className="rounded-xl px-4 py-3.5 text-sm font-medium text-white/65 transition-colors hover:bg-white/[0.05] hover:text-[#d8ff43]"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/account/tickets"
              onClick={closeMenu}
              tabIndex={isOpen ? 0 : -1}
              className="flex items-center gap-3 rounded-xl border border-[#d8ff43]/20 bg-[#d8ff43]/[0.06] px-4 py-3.5 text-sm font-semibold text-[#d8ff43] transition-colors hover:bg-[#d8ff43]/10"
            >
              <Ticket size={17} />
              My Tickets
              <ArrowUpRight size={15} className="ml-auto" />
            </Link>

            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-5">
              <Link
                href="/login"
                onClick={closeMenu}
                tabIndex={isOpen ? 0 : -1}
                className="flex items-center justify-center rounded-full border border-white/15 px-4 py-3.5 text-sm font-semibold text-white transition hover:border-[#d8ff43] hover:text-[#d8ff43]"
              >
                Log in
              </Link>

              <Link
                href="/signup"
                onClick={closeMenu}
                tabIndex={isOpen ? 0 : -1}
                className="flex items-center justify-center gap-2 rounded-full bg-[#d8ff43] px-4 py-3.5 text-sm font-bold text-black transition hover:bg-white"
              >
                Sign up
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
