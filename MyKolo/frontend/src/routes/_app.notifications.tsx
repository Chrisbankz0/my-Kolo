import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/Component/app-ui";
import { Button } from "@/Component/ui/button";
import { CheckCircle2, AlertTriangle, Info, XCircle, UserPlus, Bell } from "lucide-react";
import { notifications } from "@/Lib/mock-data";

export const Route = createFileRoute("/_app/notifications")({
  component: NotificationsPage,
});

const iconMap = {
  success: { i: CheckCircle2, c: "bg-success/10 text-success" },
  warning: { i: AlertTriangle, c: "bg-warning/15 text-warning" },
  info: { i: Info, c: "bg-ink/10 text-ink" },
  error: { i: XCircle, c: "bg-destructive/10 text-destructive" },
} as const;

function NotificationsPage() {
  return (
    <div>
      <PageHeader
        title="Notifications"
        subtitle="Stay on top of contributions, reminders and cooperative activity."
        action={<Button variant="outline" className="rounded-xl">Mark all as read</Button>}
      />

      <div className="mb-6 flex gap-1 text-sm">
        {["All", "Contributions", "Reminders", "Members"].map((t, i) => (
          <button
            key={t}
            className={`rounded-xl px-4 py-2 font-medium ${
              i === 0 ? "bg-ink text-white" : "text-muted-foreground hover:bg-muted"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="card-soft divide-y divide-border">
        {notifications.map((n) => {
          const { i: Icon, c } = iconMap[n.type as keyof typeof iconMap] ?? iconMap.info;
          const IconComp = n.title.includes("New Member") ? UserPlus : Icon;
          return (
            <div key={n.id} className="flex gap-4 p-5 hover:bg-muted/40">
              <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${c}`}>
                <IconComp className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <p className="font-semibold">{n.title}</p>
                  <span className="shrink-0 text-xs text-muted-foreground">{n.time}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{n.body}</p>
              </div>
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-white p-5">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-ink">
            <Bell className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold">Get real-time alerts on WhatsApp</p>
            <p className="text-xs text-muted-foreground">Enable WhatsApp notifications for instant contribution updates.</p>
          </div>
          <Button className="rounded-xl bg-ink text-white hover:bg-ink/90">Enable</Button>
        </div>
      </div>
    </div>
  );
}
