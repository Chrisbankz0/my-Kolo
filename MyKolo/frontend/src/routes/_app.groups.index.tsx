import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/Component/app-ui";
import { Button } from "@/Component/ui/button";
import { Plus, Users, CalendarClock, TrendingUp } from "lucide-react";
import { Progress } from "@/Component/ui/progress";
import { naira } from "@/Lib/mock-data";
import { api } from "@/Lib/api";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/_app/groups/")({
  component: GroupsPage,
});

function GroupsPage() {
  const [groups, setGroups] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.groups.list()
      .then(setGroups)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <PageHeader
        title="Savings Groups"
        subtitle="Manage your cooperatives, contribution cycles and members."
        action={
          <Link to="/groups/new">
            <Button className="rounded-xl bg-brand text-ink hover:bg-brand/90 shadow-brand">
              <Plus className="mr-1 h-4 w-4" /> Create Group
            </Button>
          </Link>
        }
      />

      {loading && <p className="text-sm text-muted-foreground">Loading groups…</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {groups.map((g, i) => (
          <div
            key={g.id}
            className="group relative overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-card"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className={`grid h-11 w-11 place-items-center rounded-xl font-black ${i % 2 === 0 ? "bg-brand text-ink" : "bg-ink text-brand"}`}>
                  {g.name[0]}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{g.name}</h3>
                <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{g.description}</p>
              </div>
              <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                {g.contributionFrequency}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-muted p-3">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Amount</p>
                <p className="mt-1 text-sm font-bold">{naira(g.contributionAmount)}</p>
              </div>
              <div className="rounded-xl bg-muted p-3">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Members</p>
                <p className="mt-1 text-sm font-bold">{g.memberCount}</p>
              </div>
              <div className="rounded-xl bg-muted p-3">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Total saved</p>
                <p className="mt-1 text-sm font-bold">{naira(g.totalSavings)}</p>
              </div>
              <div className="rounded-xl bg-muted p-3">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Status</p>
                <p className="mt-1 text-sm font-bold">{g.status}</p>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {g.memberCount}</div>
              <div className="flex items-center gap-1"><CalendarClock className="h-3.5 w-3.5" /> {g.contributionFrequency}</div>
              <div className="ml-auto flex items-center gap-1 text-success"><TrendingUp className="h-3.5 w-3.5" /> {g.status}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
