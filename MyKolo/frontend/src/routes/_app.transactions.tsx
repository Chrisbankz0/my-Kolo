import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, StatusBadge } from "@/Component/app-ui";
import { naira } from "@/Lib/mock-data";
import { api } from "@/Lib/api";
import { useState, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/Component/ui/select";
import { Label } from "@/Component/ui/label";

export const Route = createFileRoute("/_app/transactions")({
  component: TransactionsPage,
});

const statusLabel: Record<string, string> = {
  PAID: "Paid",
  PARTIAL: "Partial",
  OVERPAYMENT: "Overpaid",
};

function TransactionsPage() {
  const [groups, setGroups] = useState<any[]>([]);
  const [selectedGroup, setSelectedGroup] = useState("");
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.groups.list().then((g) => {
      setGroups(g);
      if (g.length > 0) setSelectedGroup(g[0].id);
    }).catch(console.error);
  }, []);

  useEffect(() => {
    if (!selectedGroup) return;
    setLoading(true);
    api.transactions.byGroup(selectedGroup)
      .then(setTransactions)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedGroup]);

  return (
    <div>
      <PageHeader
        title="Transactions"
        subtitle="All payments received via Nomba Virtual Accounts."
      />

      <div className="mb-5 w-64">
        <Label>Filter by group</Label>
        <Select value={selectedGroup} onValueChange={setSelectedGroup}>
          <SelectTrigger className="mt-1 h-10 rounded-xl">
            <SelectValue placeholder="Select group" />
          </SelectTrigger>
          <SelectContent>
            {groups.map((g) => (
              <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {loading && <p className="text-sm text-muted-foreground">Loading transactions…</p>}

      <div className="card-soft overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-muted/50">
            <tr>
              {["Member", "Expected", "Received", "Status", "Reference", "Date"].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {transactions.map((t) => (
              <tr key={t.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-medium">{t.memberName}</td>
                <td className="px-4 py-3">{naira(t.amountExpected)}</td>
                <td className="px-4 py-3 font-semibold">{naira(t.amountReceived)}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={statusLabel[t.status] ?? t.status} />
                </td>
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{t.reference}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {t.createdAt ? new Date(t.createdAt).toLocaleDateString("en-NG") : "—"}
                </td>
              </tr>
            ))}
            {!loading && transactions.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                  No transactions yet. They'll appear here once members start paying.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
