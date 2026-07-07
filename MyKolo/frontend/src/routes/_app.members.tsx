import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, StatusBadge } from "@/Component/app-ui";
import { Avatar, AvatarFallback, AvatarImage } from "@/Component/ui/avatar";
import { naira } from "@/Lib/mock-data";
import { api } from "@/Lib/api";
import { useState, useEffect } from "react";
import { Input } from "@/Component/ui/input";
import { Button } from "@/Component/ui/button";
import { Label } from "@/Component/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/Component/ui/select";

export const Route = createFileRoute("/_app/members")({
  component: MembersPage,
});

function MembersPage() {
  const [groups, setGroups] = useState<any[]>([]);
  const [selectedGroup, setSelectedGroup] = useState("");
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [addEmail, setAddEmail] = useState("");
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.groups.list().then(setGroups).catch(console.error);
  }, []);

  useEffect(() => {
    if (!selectedGroup) return;
    setLoading(true);
    api.members.list(selectedGroup)
      .then(setMembers)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [selectedGroup]);

  const handleAddMember = async () => {
    if (!selectedGroup || !addEmail) return;
    setAdding(true);
    setError("");
    try {
      const newMember = await api.members.add(selectedGroup, addEmail);
      setMembers((prev) => [...prev, newMember]);
      setAddEmail("");
    } catch (e: any) {
      setError(e.message);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Members"
        subtitle="View members and add them to your savings groups."
      />

      <div className="mb-6 card-soft p-5 flex flex-wrap items-end gap-4">
        <div className="space-y-1 min-w-48">
          <Label>Select group</Label>
          <Select onValueChange={setSelectedGroup}>
            <SelectTrigger className="h-10 rounded-xl">
              <SelectValue placeholder="Pick a group" />
            </SelectTrigger>
            <SelectContent>
              {groups.map((g) => (
                <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedGroup && (
          <div className="flex items-end gap-2">
            <div className="space-y-1">
              <Label>Add member by email</Label>
              <Input
                placeholder="member@email.com"
                value={addEmail}
                onChange={(e) => setAddEmail(e.target.value)}
                className="h-10 rounded-xl w-64"
              />
            </div>
            <Button
              onClick={handleAddMember}
              disabled={adding || !addEmail}
              className="h-10 rounded-xl bg-brand text-ink hover:bg-brand/90"
            >
              {adding ? "Adding…" : "Add Member"}
            </Button>
          </div>
        )}
        {error && <p className="text-sm text-red-500 w-full">{error}</p>}
      </div>

      {loading && <p className="text-sm text-muted-foreground">Loading members…</p>}

      <div className="card-soft divide-y divide-border">
        {members.map((m) => (
          <div key={m.memberId} className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage
                  src={`https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(m.name)}&backgroundColor=FFC72C&textColor=111111`}
                />
                <AvatarFallback>{m.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">{m.name}</p>
                <p className="text-xs text-muted-foreground">{m.email}</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-6 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">Account</p>
                <p className="font-mono font-medium">{m.accountNumber}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Contributed</p>
                <p className="font-semibold">{naira(m.totalContributed)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Outstanding</p>
                <p className="font-semibold text-red-500">{naira(m.outstandingBalance)}</p>
              </div>
              <StatusBadge status={m.status === "ACTIVE" ? "Paid" : m.status} />
            </div>
          </div>
        ))}
        {!loading && members.length === 0 && selectedGroup && (
          <p className="p-6 text-sm text-muted-foreground">No members yet. Add one above.</p>
        )}
        {!selectedGroup && (
          <p className="p-6 text-sm text-muted-foreground">Select a group to see its members.</p>
        )}
      </div>
    </div>
  );
}
