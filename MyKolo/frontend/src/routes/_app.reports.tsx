import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/Component/app-ui";
import { Button } from "@/Component/ui/button";
import { Download, FileText } from "lucide-react";
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { monthly, memberGrowth, naira } from "@/Lib/mock-data";

export const Route = createFileRoute("/_app/reports")({
  component: ReportsPage,
});

const outstanding = [
  { g: "Balogun", v: 320 },
  { g: "Grace", v: 180 },
  { g: "Andela", v: 640 },
  { g: "Wuse", v: 420 },
  { g: "Unilag", v: 260 },
];

const perf = [
  { m: "Adaeze O.", pct: 100 },
  { m: "Tunde B.", pct: 96 },
  { m: "Chinelo U.", pct: 92 },
  { m: "Fatima B.", pct: 88 },
  { m: "Segun A.", pct: 78 },
  { m: "Emeka N.", pct: 66 },
];

function ReportsPage() {
  return (
    <div>
      <PageHeader
        title="Reports"
        subtitle="Financial insights across all your cooperative groups."
        action={
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-xl"><FileText className="mr-1 h-4 w-4" /> Generate PDF</Button>
            <Button className="rounded-xl bg-brand text-ink hover:bg-brand/90"><Download className="mr-1 h-4 w-4" /> Export</Button>
          </div>
        }
      />

      <div className="mb-6 grid gap-4 md:grid-cols-4">
        {[
          { l: "Total savings", v: naira(142_800_000), s: "+12.4% MoM" },
          { l: "Avg. collection rate", v: "94.2%", s: "+1.8pp" },
          { l: "Overdue balance", v: naira(3_450_000), s: "-2.1%" },
          { l: "Best performing group", v: "Unilag Co-op", s: "98% on-time" },
        ].map((k) => (
          <div key={k.l} className="card-soft p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{k.l}</p>
            <p className="mt-2 text-2xl font-bold">{k.v}</p>
            <p className="mt-1 text-xs text-success">{k.s}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card-soft p-6">
          <p className="mb-4 text-sm font-semibold">Monthly savings</p>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" vertical={false} />
                <XAxis dataKey="m" tickLine={false} axisLine={false} fontSize={12} stroke="#6B7280" />
                <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="#6B7280" />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #eee" }} />
                <Bar dataKey="contributions" fill="#FFC72C" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-soft p-6">
          <p className="mb-4 text-sm font-semibold">Collection rate</p>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" vertical={false} />
                <XAxis dataKey="m" tickLine={false} axisLine={false} fontSize={12} stroke="#6B7280" />
                <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="#6B7280" domain={[60, 100]} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #eee" }} />
                <Line type="monotone" dataKey="collection" stroke="#111" strokeWidth={3} dot={{ r: 4, fill: "#FFC72C" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-soft p-6">
          <p className="mb-4 text-sm font-semibold">Payment trends</p>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={memberGrowth}>
                <defs>
                  <linearGradient id="fillInk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#111111" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#111111" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" vertical={false} />
                <XAxis dataKey="m" tickLine={false} axisLine={false} fontSize={12} stroke="#6B7280" />
                <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="#6B7280" />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #eee" }} />
                <Area type="monotone" dataKey="members" stroke="#111" strokeWidth={2.5} fill="url(#fillInk)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-soft p-6">
          <p className="mb-4 text-sm font-semibold">Outstanding by group (₦k)</p>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={outstanding} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" horizontal={false} />
                <XAxis type="number" tickLine={false} axisLine={false} fontSize={12} stroke="#6B7280" />
                <YAxis type="category" dataKey="g" tickLine={false} axisLine={false} fontSize={12} stroke="#6B7280" width={70} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #eee" }} />
                <Bar dataKey="v" fill="#EF4444" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-soft p-6 lg:col-span-2">
          <p className="mb-4 text-sm font-semibold">Top member performance</p>
          <div className="space-y-3">
            {perf.map((p) => (
              <div key={p.m}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium">{p.m}</span>
                  <span className="text-muted-foreground">{p.pct}% on-time</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-brand" style={{ width: `${p.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
