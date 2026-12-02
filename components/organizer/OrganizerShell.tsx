
import Link from "next/link";
import {
  Activity,
  CalendarDays,
  ChartNoAxesCombined,
  LayoutDashboard,
  LogOut,
  Radio,
  Ticket,
  Users,
  Mail,
} from "lucide-react";
import { logout } from "@/lib/auth/actions";

const navigation = [
  {
    label: "Overview",
    href: "/organizer",
    icon: LayoutDashboard,
  },
  {
    label: "Events",
    href: "/organizer/events",
    icon: CalendarDays,
  },
  {
    label: "On-sale Control",
    href: "/organizer/control-center",
    icon: Radio,
  },
  {
    label: "Attendees",
    href: "/organizer/attendees",
    icon: Users,
  },
  {
    label: "Inventory",
    href: "/organizer/inventory",
    icon: Ticket,
  },
  {
    label: "Analytics",
    href: "/organizer/analytics",
    icon: ChartNoAxesCombined,
  },
];

type OrganizerShellProps = {
  children: React.ReactNode;
  email: string;
  role: "owner" | "organizer";
};

export default function OrganizerShell({
  children,
  email,
  role,
}: OrganizerShellProps) {
  const visibleNavigation = [
    ...navigation,
    ...(role === "owner"
      ? [
          {
            label: "Invitations",
            href: "/organizer/invitations",
            icon: Mail,
          },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="border-b border-border bg-card p-5 lg:min-h-screen lg:border-b-0 lg:border-r lg:p-6">
        <Link href="/organizer" className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-lg font-black text-primary-foreground">
            P
          </div>
          <div>
            <p className="font-bold tracking-[0.2em]">NIBIRU</p>
            <p className="text-xs text-muted-foreground">
              Organizer platform
            </p>
          </div>
        </Link>

        <div className="mb-4 mt-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Workspace
          </p>
        </div>

        <nav className="flex flex-wrap gap-2 lg:flex-col">
          {visibleNavigation.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-muted-foreground transition hover:bg-secondary hover:text-foreground"
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 hidden rounded-xl border border-border bg-background p-4 lg:block">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Activity size={16} className="text-primary" />
            Platform status
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Demo environment operational
          </p>
          <div className="mt-3 flex items-center gap-2">
            <span className="size-2 rounded-full bg-primary" />
            <span className="text-xs text-primary">All systems normal</span>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-6 py-4 lg:px-10">
          <div>
            <p className="text-sm font-medium">Organizer workspace</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Demo environment
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-muted-foreground sm:block">
              {email}
            </span>

            <form action={logout}>
              <button
                type="submit"
                className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm transition hover:bg-secondary"
              >
                <LogOut size={16} />
                Sign out
              </button>
            </form>
          </div>
        </header>

        <div className="px-6 py-8 lg:px-10 lg:py-10">
          {children}
        </div>
      </div>
    </div>
  );
}
