import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Wallet,
  Users,
  UsersRound,
  Clock,
  ArrowRight,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { PageHeader, StatusBadge } from "@/Component/app-ui";
import { naira } from "@/Lib/mock-data";
import { Avatar, AvatarImage, AvatarFallback } from "@/Component/ui/avatar";
import { api, auth } from "@/Lib/api";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/_app/dashboard")({
  component: Dashboard,
});

const statusLabel: Record<string, string> = {
  PAID: "Paid",
  PENDING: "Pending",
  OVERDUE: "Overdue",
  PARTIAL: "Partial",
  OVERPAYMENT: "Overpaid",
};

const statusColors: Record<string, string> = {
  Paid: "#22C55E",
  Pending: "#F59E0B",
  Overdue: "#EF4444",
  Partial: "#FFC72C",
  Overpaid: "#6366F1",
};

function Dashboard() {
  const user = auth.getUser();
  const firstName = user?.name?.split(" ")[0] || "there";

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [groups, setGroups] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const groupList = await api.groups.list();
        if (cancelled) return;
        setGroups(groupList);

        const memberLists = await Promise.all(
          groupList.map((g: any) => api.members.list(g.id).catch(() => []))
        );
        const txLists = await Promise.all(
          groupList.map((g: any) => api.transactions.byGroup(g.id).catch(() => []))
        );

        if (cancelled) return;
        setMembers(memberLists.flat());
        setTransactions(txLists.flat());
      } catch (e: any) {
        if (!cancelled) setError(e.message || "Failed to load dashboard data");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const totalSavings = groups.reduce((sum, g) => sum + (g.totalSavings || 0), 0);
  const activeGroups = groups.length;
  const totalMembers = groups.reduce((sum, g) => sum + (g.memberCount || 0), 0);
  const totalOutstanding = members.reduce((sum, m) => sum + (m.outstandingBalance || 0), 0);

  const now = new Date();
  const monthlyContributions = transactions
    .filter((t) => {
      if (!t.createdAt) return false;
      const d = new Date(t.createdAt);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    })
    .reduce((sum, t) => sum + (t.amountReceived || 0), 0);

  const kpis = [
    { label: "Total Savings", value: naira(totalSavings), icon: Wallet, accent: "bg-brand text-ink" },
    { label: "Active Groups", value: String(activeGroups), icon: UsersRound, accent: "bg-white text-ink border border-border" },
    { label: "Total Members", value: String(totalMembers), icon: Users, accent: "bg-white text-ink border border-border" },
    { label: "This Month's Contributions", value: naira(monthlyContributions), icon: Wallet, accent: "bg-white text-ink border border-border" },
    { label: "Outstanding", value: naira(totalOutstanding), icon: Clock, accent: "bg-ink text-white" },
  ];

  const statusCounts: Record<string, number> = {};
  for (const t of transactions) {
    const label = statusLabel[t.status] ?? t.status ?? "Unknown";
    statusCounts[label] = (statusCounts[label] || 0) + 1;
  }
  const totalTx = transactions.length || 1;
  const completion = Object.entries(statusCounts).map(([name, count]) => ({
    name,
    value: Math.round((count / totalTx) * 100),
  }));

  const recentPayments = [...transactions]
    .filter((t) => t.createdAt)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 6);

  const recentMembers = members.slice(0, 4);

  return (
    <div>
      <PageHeader
        title={`Good morning, ${firstName} 👋`}
        subtitle="Here's what's happening with your cooperative today."
      />

      {loading && <p className="text-sm text-muted-foreground">Loading dashboard…</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}

      {!loading && !error && (
        <>
          {/* KPI cards */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
            {kpis.map((k) => (
              <div key={k.label} className={`rounded-2xl p-5 shadow-soft ${k.accent}`}>
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-black/10">
                  <k.icon className="h-4 w-4" />
                </div>
                <p className="mt-4 text-xs opacity-80">{k.label}</p>
                <p className="mt-1 text-2xl font-bold tracking-tight">{k.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {/* Recent payments */}
            <div className="card-soft p-6 lg:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-semibold">Recent payments</p>
                <Link to="/transactions" className="text-xs font-semibold text-ink hover:text-brand">
                  View all <ArrowRight className="ml-0.5 inline h-3 w-3" />
                </Link>
              </div>
              <div className="divide-y divide-border">
                {recentPayments.map((t) => (
                  <div key={t.id} className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage
                          src={`https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(t.memberName || "")}&backgroundColor=FFC72C`}
                        />
                        <AvatarFallback>{(t.memberName || "?")[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{t.memberName}</p>
                        <p className="text-xs text-muted-foreground">{t.reference}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">{naira(t.amountReceived)}</p>
                      <StatusBadge status={statusLabel[t.status] ?? t.status} />
                    </div>
                  </div>
                ))}
                {recentPayments.length === 0 && (
                  <p className="py-6 text-sm text-muted-foreground">
                    No payments yet. They'll appear here once members start contributing.
                  </p>
                )}
              </div>
            </div>

            {/* Completion breakdown */}
            <div className="card-soft p-6">
              <div className="mb-4">
                <p className="text-sm font-semibold">Contribution completion</p>
                <p className="text-xs text-muted-foreground">Across all groups</p>
              </div>
              {completion.length > 0 ? (
                <>
                  <div className="h-48">
                    <ResponsiveContainer>
                      <PieChart>
                        <Pie data={completion} innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                          {completion.map((c, i) => (
                            <Cell key={i} fill={statusColors[c.name] || "#999"} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #eee" }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-2 space-y-2 text-xs">
                    {completion.map((c) => (
                      <div key={c.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ background: statusColors[c.name] || "#999" }}
                          />
                          <span className="text-muted-foreground">{c.name}</span>
                        </div>
                        <span className="font-semibold">{c.value}%</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">No contributions recorded yet.</p>
              )}
            </div>
          </div>

          {/* Members */}
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            <div className="card-soft p-6 lg:col-span-1">
              <p className="text-sm font-semibold">Members</p>
              <div className="mt-4 space-y-3">
                {recentMembers.map((m) => (
                  <div key={m.memberId} className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarImage
                        src={`https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(m.name)}&backgroundColor=FFC72C&textColor=111111`}
                      />
                      <AvatarFallback>{m.name?.[0]}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{m.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{m.email}</p>
                    </div>
                  </div>
                ))}
                {recentMembers.length === 0 && (
                  <p className="text-sm text-muted-foreground">No members yet.</p>
                )}
              </div>
              <Link to="/members" className="mt-4 inline-flex items-center text-xs font-semibold text-ink hover:text-brand">
                View all members <ArrowRight className="ml-0.5 inline h-3 w-3" />
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
