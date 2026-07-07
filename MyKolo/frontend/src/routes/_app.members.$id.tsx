import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { PageHeader, StatusBadge } from "@/Component/app-ui";
import { Button } from "@/Component/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/Component/ui/avatar";
import { members, contributions, naira } from "@/Lib/mock-data";
import { ArrowLeft, Copy, Mail, Phone, MapPin, CheckCircle2, Clock, Wallet } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, Tooltip } from "recharts";

export const Route = createFileRoute("/_app/members/$id")({
  component: MemberProfile,
});

function MemberProfile() {
  const { id } = useParams({ from: "/_app/members/$id" });
  const m = members.find((x) => x.id === id) ?? members[0];
  const history = [
    { m: "Jan", v: 5000 },
    { m: "Feb", v: 5000 },
    { m: "Mar", v: 7500 },
    { m: "Apr", v: 5000 },
    { m: "May", v: 10000 },
    { m: "Jun", v: 7500 },
  ];

  return (
    <div>
      <Link to="/members" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> Back to members
      </Link>

      <PageHeader
        title={m.name}
        subtitle={m.group}
        action={
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-xl">Message</Button>
            <Button className="rounded-xl bg-ink text-white hover:bg-ink/90">Send reminder</Button>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left */}
        <div className="space-y-6">
          <div className="card-soft p-6 text-center">
            <Avatar className="mx-auto h-24 w-24 ring-4 ring-brand">
              <AvatarImage src={m.avatar} />
              <AvatarFallback>{m.name[0]}</AvatarFallback>
            </Avatar>
            <p className="mt-4 text-lg font-bold">{m.name}</p>
            <p className="text-sm text-muted-foreground">Member since Jan 2026</p>
            <div className="mt-4 flex justify-center"><StatusBadge status={m.status} /></div>

            <div className="mt-6 space-y-3 text-left text-sm">
              <div className="flex items-center gap-3"><Phone className="h-4 w-4 text-muted-foreground" /> {m.phone}</div>
              <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-muted-foreground" /> {m.email}</div>
              <div className="flex items-center gap-3"><MapPin className="h-4 w-4 text-muted-foreground" /> Lagos, Nigeria</div>
            </div>
          </div>

          {/* Virtual Account */}
          <div className="rounded-2xl bg-ink p-6 text-white shadow-elevated">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-white/60">Virtual Account</p>
                <p className="text-sm font-medium">{m.name}</p>
              </div>
              <span className="rounded-full bg-brand px-2.5 py-1 text-xs font-semibold text-ink">Nomba</span>
            </div>
            <p className="mt-6 font-mono text-2xl tracking-widest">7048 219 043</p>
            <p className="mt-1 text-xs text-white/60">Nomba MFB</p>
            <Button className="mt-5 w-full rounded-xl bg-brand text-ink hover:bg-brand/90">
              <Copy className="mr-2 h-4 w-4" /> Copy account number
            </Button>
          </div>
        </div>

        {/* Right */}
        <div className="space-y-6 lg:col-span-2">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { l: "Savings balance", v: naira(m.paid), i: Wallet, tone: "bg-brand text-ink" },
              { l: "Cycles completed", v: "8 / 12", i: CheckCircle2, tone: "bg-white border border-border" },
              { l: "Outstanding", v: naira(m.outstanding), i: Clock, tone: "bg-white border border-border" },
            ].map((k) => (
              <div key={k.l} className={`rounded-2xl p-5 shadow-soft ${k.tone}`}>
                <k.i className="h-5 w-5" />
                <p className="mt-4 text-xs opacity-70">{k.l}</p>
                <p className="mt-1 text-2xl font-bold">{k.v}</p>
              </div>
            ))}
          </div>

          <div className="card-soft p-6">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-semibold">Contribution history</p>
              <span className="text-xs text-muted-foreground">Last 6 months</span>
            </div>
            <div className="h-40">
              <ResponsiveContainer>
                <LineChart data={history}>
                  <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #eee" }} />
                  <Line type="monotone" dataKey="v" stroke="#FFC72C" strokeWidth={3} dot={{ r: 4, fill: "#111" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card-soft p-6">
            <p className="mb-4 text-sm font-semibold">Recent transactions</p>
            <div className="divide-y divide-border">
              {contributions.slice(0, 5).map((c) => (
                <div key={c.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-medium">{c.method}</p>
                    <p className="text-xs text-muted-foreground">{c.date} · {c.ref}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{naira(c.amount)}</p>
                    <StatusBadge status={c.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-soft p-6">
            <p className="mb-4 text-sm font-semibold">Contribution timeline</p>
            <ol className="space-y-4 border-l border-border pl-6">
              {[
                { d: "Jun 28, 2026", t: "Paid ₦5,000", s: "Paid" },
                { d: "Jun 21, 2026", t: "Paid ₦5,000", s: "Paid" },
                { d: "Jun 14, 2026", t: "Partial ₦2,500", s: "Partial" },
                { d: "Jun 07, 2026", t: "Paid ₦5,000", s: "Paid" },
                { d: "May 31, 2026", t: "Missed contribution", s: "Overdue" },
              ].map((e, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[27px] top-1 grid h-3 w-3 place-items-center rounded-full bg-brand ring-4 ring-background" />
                  <p className="text-sm font-medium">{e.t}</p>
                  <p className="text-xs text-muted-foreground">{e.d}</p>
                  <div className="mt-1"><StatusBadge status={e.s} /></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
