import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, StatusBadge } from "@/Component/app-ui";
import { Button } from "@/Component/ui/button";
import { Input } from "@/Component/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/Component/ui/table";
import { Search, Filter, Download } from "lucide-react";
import { contributions, naira } from "@/Lib/mock-data";

export const Route = createFileRoute("/_app/contributions")({
  component: ContributionsPage,
});

const tabs = [
  { label: "All", count: 148, tone: "bg-ink text-white" },
  { label: "Paid", count: 96, tone: "bg-success/10 text-success" },
  { label: "Pending", count: 27, tone: "bg-warning/15 text-warning" },
  { label: "Overdue", count: 14, tone: "bg-destructive/10 text-destructive" },
  { label: "Partial", count: 8, tone: "bg-brand/20 text-ink" },
  { label: "Overpaid", count: 3, tone: "bg-ink text-brand" },
];

function ContributionsPage() {
  return (
    <div>
      <PageHeader
        title="Contributions"
        subtitle="Track every contribution across all your cooperative groups."
        action={
          <Button variant="outline" className="rounded-xl">
            <Download className="mr-1 h-4 w-4" /> Export CSV
          </Button>
        }
      />

      <div className="mb-6 grid gap-4 md:grid-cols-3 lg:grid-cols-5">
        {tabs.slice(1).map((t) => (
          <div key={t.label} className="card-soft p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {t.label}
              </p>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${t.tone}`}>
                {t.count}
              </span>
            </div>
            <p className="mt-3 text-2xl font-bold">{naira(t.count * 12500)}</p>
            <p className="mt-1 text-xs text-muted-foreground">This cycle</p>
          </div>
        ))}
      </div>

      <div className="card-soft overflow-hidden">
        <div className="flex flex-wrap items-center gap-2 border-b border-border p-4">
          <div className="flex gap-1 text-xs">
            {tabs.map((t, i) => (
              <button
                key={t.label}
                className={`rounded-lg px-3 py-1.5 font-medium ${
                  i === 0 ? "bg-ink text-white" : "text-muted-foreground hover:bg-muted"
                }`}
              >
                {t.label} <span className="ml-1 opacity-60">{t.count}</span>
              </button>
            ))}
          </div>
          <div className="relative ml-auto flex-1 min-w-[200px] max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search…" className="h-9 rounded-xl bg-muted pl-10" />
          </div>
          <Button variant="outline" className="h-9 rounded-xl">
            <Filter className="mr-1 h-4 w-4" /> Filter
          </Button>
        </div>

        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Member</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Reference</TableHead>
              <TableHead>Payment method</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {contributions.map((c) => (
              <TableRow key={c.id} className="hover:bg-muted/40">
                <TableCell className="font-medium">{c.member}</TableCell>
                <TableCell className="text-right font-semibold">{naira(c.amount)}</TableCell>
                <TableCell className="text-muted-foreground">{c.date}</TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">{c.ref}</TableCell>
                <TableCell className="text-muted-foreground">{c.method}</TableCell>
                <TableCell><StatusBadge status={c.status} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
