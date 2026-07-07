import { Link, Outlet, useRouterState, createFileRoute } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Users,
  UsersRound,
  Wallet,
  ArrowLeftRight,
  BarChart3,
  Bell,
  Settings,
  Search,
  Plus,
  Menu,
  X,
  CreditCard,
} from "lucide-react";
import { useState } from "react";
import { Logo } from "@/Component/logo";
import { Input } from "@/Component/ui/input";
import { Button } from "@/Component/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/Component/ui/avatar";
import { auth } from "@/Lib/api";

export const Route = createFileRoute("/_app")({
  component: AppLayout,
});

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/groups", label: "Groups", icon: UsersRound },
  { to: "/members", label: "Members", icon: Users },
  { to: "/contributions", label: "Contributions", icon: Wallet },
  { to: "/transactions", label: "Transactions", icon: ArrowLeftRight },
  { to: "/virtual-account", label: "Virtual Account", icon: CreditCard },
  { to: "/reports", label: "Reports", icon: BarChart3 },
  { to: "/notifications", label: "Notifications", icon: Bell },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

function AppLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const user = auth.getUser();
  const userName = user?.name || "User";
  const initials = userName
    .split(" ")
    .map((part: string) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-muted/40 text-ink">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 shrink-0 border-r border-border bg-sidebar transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-5">
          <Logo />
          <button
            className="lg:hidden text-muted-foreground"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex flex-col gap-1 p-3">
          {nav.map((item) => {
            const active =
              pathname === item.to || (item.to !== "/dashboard" && pathname.startsWith(item.to));
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-ink text-white"
                    : "text-muted-foreground hover:bg-muted hover:text-ink"
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? "text-brand" : ""}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-4 left-3 right-3">
          <div className="rounded-2xl bg-ink p-4 text-white">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-ink">
              <Wallet className="h-4 w-4" />
            </div>
            <p className="mt-3 text-sm font-semibold">Powered by Nomba</p>
            <p className="mt-1 text-xs text-white/70">
              Instant virtual account reconciliation for every contribution.
            </p>
          </div>
        </div>
      </aside>

      {/* Content */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur lg:px-8">
          <button
            className="lg:hidden text-muted-foreground"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="relative hidden max-w-md flex-1 md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search members, groups, transactions…"
              className="h-10 rounded-xl border-border bg-muted pl-10"
            />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Link to="/groups/new">
              <Button className="rounded-xl bg-brand text-ink hover:bg-brand/90 shadow-brand">
                <Plus className="mr-1 h-4 w-4" /> Create Group
              </Button>
            </Link>
            <Link to="/notifications" className="relative rounded-xl p-2 hover:bg-muted">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
            </Link>
            <Avatar className="h-9 w-9 ring-2 ring-brand">
              <AvatarImage
                src={`https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(
                  userName
                )}&backgroundColor=111111&textColor=FFC72C`}
              />
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          </div>
        </header>

        <main className="p-4 lg:p-8">
          <Outlet />
        </main>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </div>
  );
}
