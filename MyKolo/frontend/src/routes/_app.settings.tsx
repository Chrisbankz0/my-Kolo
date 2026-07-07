import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/Component/app-ui";
import { Button } from "@/Component/ui/button";
import { Input } from "@/Component/ui/input";
import { Label } from "@/Component/ui/label";
import { Switch } from "@/Component/ui/switch";
import { Avatar, AvatarImage, AvatarFallback } from "@/Component/ui/avatar";
import { User, Building2, Shield, Bell, CreditCard, Palette } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/_app/settings")({
  component: SettingsPage,
});

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "org", label: "Organization", icon: Building2 },
  { id: "security", label: "Security", icon: Shield },
  { id: "notif", label: "Notifications", icon: Bell },
  { id: "payments", label: "Payment Settings", icon: CreditCard },
  { id: "appearance", label: "Appearance", icon: Palette },
];

function SettingsPage() {
  const [tab, setTab] = useState("profile");

  return (
    <div>
      <PageHeader title="Settings" subtitle="Manage your account, organization and preferences." />

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <nav className="card-soft h-fit p-3">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${
                tab === t.id ? "bg-ink text-white" : "text-muted-foreground hover:bg-muted"
              }`}
            >
              <t.icon className={`h-4 w-4 ${tab === t.id ? "text-brand" : ""}`} />
              {t.label}
            </button>
          ))}
        </nav>

        <div className="card-soft p-6">
          {tab === "profile" && <ProfileForm />}
          {tab === "org" && <OrgForm />}
          {tab === "security" && <SecurityForm />}
          {tab === "notif" && <NotifForm />}
          {tab === "payments" && <PaymentsForm />}
          {tab === "appearance" && <AppearanceForm />}
        </div>
      </div>
    </div>
  );
}

function Section({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-lg font-semibold">{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

function ProfileForm() {
  return (
    <Section title="Profile" desc="Update your personal information.">
      <div className="mb-6 flex items-center gap-4">
        <Avatar className="h-16 w-16 ring-2 ring-brand">
          <AvatarImage src="https://api.dicebear.com/9.x/initials/svg?seed=Ada%20Nwosu&backgroundColor=111111&textColor=FFC72C" />
          <AvatarFallback>AN</AvatarFallback>
        </Avatar>
        <div>
          <Button className="rounded-xl bg-ink text-white hover:bg-ink/90">Change photo</Button>
          <p className="mt-2 text-xs text-muted-foreground">JPG or PNG · max 2MB</p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="First name" defaultValue="Adaeze" />
        <Field label="Last name" defaultValue="Okafor" />
        <Field label="Email" defaultValue="adaeze@mykolo.ng" />
        <Field label="Phone" defaultValue="+234 801 234 5678" />
      </div>
      <div className="mt-6 flex justify-end gap-2 border-t border-border pt-6">
        <Button variant="outline" className="rounded-xl">Cancel</Button>
        <Button className="rounded-xl bg-brand text-ink hover:bg-brand/90">Save changes</Button>
      </div>
    </Section>
  );
}

function OrgForm() {
  return (
    <Section title="Organization" desc="Details about your cooperative organization.">
      <div className="grid gap-4">
        <Field label="Organization name" defaultValue="Balogun Market Traders" />
        <Field label="Registration number" defaultValue="RC-1928374" />
        <Field label="Address" defaultValue="14 Balogun Street, Lagos Island, Lagos" />
      </div>
    </Section>
  );
}

function SecurityForm() {
  return (
    <Section title="Security" desc="Manage your password and 2FA settings.">
      <div className="grid gap-4">
        <Field label="Current password" type="password" />
        <Field label="New password" type="password" />
        <Field label="Confirm password" type="password" />
      </div>
      <div className="mt-8 flex items-center justify-between rounded-xl border border-border p-4">
        <div>
          <p className="font-medium">Two-factor authentication</p>
          <p className="text-xs text-muted-foreground">Add an extra layer of security to your account.</p>
        </div>
        <Switch />
      </div>
    </Section>
  );
}

function NotifForm() {
  return (
    <Section title="Notifications" desc="Choose what you'd like to be notified about.">
      {[
        "New contribution received",
        "Payment reminders",
        "Overdue contributions",
        "New member joins a group",
        "Weekly digest",
      ].map((n) => (
        <div key={n} className="flex items-center justify-between border-b border-border py-4 last:border-0">
          <span className="text-sm">{n}</span>
          <Switch defaultChecked={n !== "Weekly digest"} />
        </div>
      ))}
    </Section>
  );
}

function PaymentsForm() {
  return (
    <Section title="Payment settings" desc="Configure how contributions are collected.">
      <div className="rounded-2xl border border-border bg-muted p-5">
        <p className="text-sm font-semibold">Nomba Virtual Accounts</p>
        <p className="mt-1 text-xs text-muted-foreground">Connected · Auto-reconciliation enabled</p>
        <div className="mt-4 flex gap-2">
          <Button variant="outline" className="rounded-xl">Manage</Button>
          <Button variant="outline" className="rounded-xl text-destructive">Disconnect</Button>
        </div>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Field label="Default currency" defaultValue="Nigerian Naira (₦)" />
        <Field label="Payout schedule" defaultValue="End of cycle" />
      </div>
    </Section>
  );
}

function AppearanceForm() {
  return (
    <Section title="Appearance" desc="Customize how MyKolo looks for you.">
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { n: "Light", c: "bg-white border-2 border-brand" },
          { n: "Dark", c: "bg-ink" },
          { n: "System", c: "bg-gradient-to-br from-white to-ink" },
        ].map((t) => (
          <button key={t.n} className="rounded-2xl border border-border p-3 text-left hover:border-brand">
            <div className={`h-24 rounded-xl ${t.c}`} />
            <p className="mt-3 text-sm font-medium">{t.n}</p>
          </button>
        ))}
      </div>
    </Section>
  );
}

function Field({
  label,
  defaultValue,
  type = "text",
}: {
  label: string;
  defaultValue?: string;
  type?: string;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Input defaultValue={defaultValue} type={type} className="h-11 rounded-xl" />
    </div>
  );
}
