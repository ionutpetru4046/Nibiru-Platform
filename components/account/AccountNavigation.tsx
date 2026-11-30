
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  LogOut,
  Settings2,
  Ticket,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

const navigation = [
  {
    label: "Overview",
    href: "/account",
    icon: LayoutDashboard,
  },
  {
    label: "My Tickets",
    href: "/account/tickets",
    icon: Ticket,
  },
  {
    label: "Settings",
    href: "/account/settings",
    icon: Settings2,
  },
];

export default function AccountNavigation() {
  const pathname = usePathname();
  const router = useRouter();

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  async function handleLogout() {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    setLogoutError("");

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Participant logout failed:", error);

      setLogoutError("Unable to log out. Please try again.");
      setIsLoggingOut(false);
    }
  }

  return (
    <div className="mb-8">
      <nav
        aria-label="Account navigation"
        className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4"
      >
        <div className="flex flex-wrap gap-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#d8ff43] text-black"
                    : "text-white/50 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                <Icon size={17} />
                {item.label}
              </Link>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white/50 transition hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <LogOut size={17} />
          {isLoggingOut ? "Logging out..." : "Log out"}
        </button>
      </nav>

      {logoutError && (
        <p role="alert" className="mt-3 text-sm text-red-400">
          {logoutError}
        </p>
      )}
    </div>
  );
}
