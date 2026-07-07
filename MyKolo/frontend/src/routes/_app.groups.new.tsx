import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PageHeader } from "@/Component/app-ui";
import { Button } from "@/Component/ui/button";
import { Input } from "@/Component/ui/input";
import { Label } from "@/Component/ui/label";
import { Textarea } from "@/Component/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/Component/ui/select";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useState } from "react";
import { api } from "@/Lib/api";

export const Route = createFileRoute("/_app/groups/new")({
  component: NewGroup,
});

function NewGroup() {
  const nav = useNavigate();
  const [frequency, setFrequency] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = e.currentTarget;

    try {
      await api.groups.create({
        name: (form.elements.namedItem("name") as HTMLInputElement).value,
        description: (form.elements.namedItem("desc") as HTMLTextAreaElement).value,
        contributionAmount: Number((form.elements.namedItem("amount") as HTMLInputElement).value),
        contributionFrequency: frequency.toUpperCase(),
      });
      nav({ to: "/groups" });
    } catch (err: any) {
      setError(err.message || "Failed to create group");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        onClick={() => nav({ to: "/groups" })}
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" /> Back to groups
      </button>

      <PageHeader
        title="Create a savings group"
        subtitle="Set up a cooperative in under 3 minutes. Members will each get a Nomba virtual account."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="card-soft space-y-6 p-6 lg:col-span-2">
          <div className="space-y-2">
            <Label htmlFor="name">Group name</Label>
            <Input id="name" name="name" placeholder="e.g. Balogun Market Traders" className="h-11 rounded-xl" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="desc">Description</Label>
            <Textarea id="desc" name="desc" placeholder="A short description of your cooperative" rows={3} className="rounded-xl" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="amount">Contribution amount (₦)</Label>
              <Input id="amount" name="amount" type="number" placeholder="5000" className="h-11 rounded-xl" required />
            </div>
            <div className="space-y-2">
              <Label>Contribution frequency</Label>
              <Select onValueChange={setFrequency} required>
                <SelectTrigger className="h-11 rounded-xl">
                  <SelectValue placeholder="Choose frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="bi_weekly">Bi-Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <div className="flex justify-end gap-3 border-t border-border pt-6">
            <Button type="button" variant="outline" className="rounded-xl" onClick={() => nav({ to: "/groups" })}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="rounded-xl bg-brand text-ink hover:bg-brand/90 shadow-brand">
              {loading ? "Creating…" : "Create group"}
            </Button>
          </div>
        </form>

        <div className="card-soft p-6">
          <div className="flex items-center gap-2 text-brand">
            <Sparkles className="h-4 w-4" />
            <p className="text-xs font-semibold uppercase tracking-wider">What happens next</p>
          </div>
          <ol className="mt-5 space-y-5 text-sm">
            {[
              "Your group is created instantly.",
              "Each added member is assigned a Nomba virtual account.",
              "Contributions reconcile automatically as members pay.",
              "You'll see real-time reports on your dashboard.",
            ].map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-xs font-bold text-brand">
                  {i + 1}
                </span>
                <span className="text-muted-foreground">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
