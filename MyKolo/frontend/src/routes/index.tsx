import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Wallet,
  ShieldCheck,
  Zap,
  Users,
  BarChart3,
  Bell,
  Sparkles,
  CheckCircle2,
  Building2,
  Church,
  Store,
  Briefcase,
} from "lucide-react";
import { Button } from "@/Component/ui/button";
import { Logo } from "@/Component/logo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MyKolo — Modern Cooperative Savings, Powered by Virtual Accounts" },
      {
        name: "description",
        content:
          "Digitize your Ajo, Esusu or cooperative savings with automated Nomba virtual accounts. Instant reconciliation, transparent records, zero stress.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-ink">
      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Logo />
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-ink">Features</a>
            <a href="#benefits" className="text-sm font-medium text-muted-foreground hover:text-ink">Benefits</a>
            <a href="#for-who" className="text-sm font-medium text-muted-foreground hover:text-ink">Who it's for</a>
            <a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-ink">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login">
              <Button variant="ghost" className="rounded-xl">Log in</Button>
            </Link>
            <Link to="/register">
              <Button className="rounded-xl bg-ink text-white hover:bg-ink/90">Get started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="absolute -top-20 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-brand/40 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-20 lg:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-muted-foreground shadow-soft">
              <Sparkles className="h-3.5 w-3.5 text-brand" />
              Powered by Nomba Virtual Accounts
            </span>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              Modern Cooperative Savings <br />
              <span className="relative inline-block">
                <span className="relative z-10">Powered by Virtual Accounts.</span>
                <span className="absolute inset-x-0 bottom-2 h-3 rounded-md bg-brand/70" />
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              MyKolo digitizes the traditional Nigerian Ajo &amp; Esusu system. Automate
              contributions, reconcile payments instantly, and manage cooperative savings
              transparently — for markets, churches, employees and communities.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/register">
                <Button size="lg" className="h-12 rounded-xl bg-brand px-6 text-ink shadow-brand hover:bg-brand/90">
                  Create Your Group <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="outline" className="h-12 rounded-xl border-border px-6">
                  View live demo
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              No card required · Free for groups under 25 members
            </p>
          </div>

          {/* Dashboard preview */}
          <div className="relative mx-auto mt-16 max-w-6xl">
            <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-elevated">
              <div className="flex items-center gap-1.5 border-b border-border bg-muted px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
                <span className="ml-3 text-xs text-muted-foreground">app.mykolo.ng/dashboard</span>
              </div>
              <div className="grid gap-4 p-6 md:grid-cols-4">
                {[
                  { label: "Total Savings", value: "₦142.8M", tone: "bg-brand text-ink" },
                  { label: "Active Groups", value: "1,284", tone: "bg-ink text-white" },
                  { label: "Members", value: "38,921", tone: "bg-white text-ink border border-border" },
                  { label: "Collection Rate", value: "94.2%", tone: "bg-white text-ink border border-border" },
                ].map((k) => (
                  <div key={k.label} className={`rounded-2xl p-5 ${k.tone}`}>
                    <p className="text-xs opacity-80">{k.label}</p>
                    <p className="mt-2 text-3xl font-bold tracking-tight">{k.value}</p>
                    <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
                      <div className="h-full w-4/5 rounded-full bg-current opacity-70" />
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid gap-4 px-6 pb-6 md:grid-cols-3">
                <div className="rounded-2xl border border-border p-5 md:col-span-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">Monthly contributions</p>
                    <span className="text-xs text-muted-foreground">Last 7 months</span>
                  </div>
                  <div className="mt-6 flex h-32 items-end gap-3">
                    {[45, 60, 52, 78, 66, 92, 88].map((h, i) => (
                      <div key={i} className="flex flex-1 flex-col items-center gap-2">
                        <div className="w-full rounded-t-md bg-ink/10">
                          <div className="rounded-t-md bg-brand" style={{ height: `${h}%`, minHeight: 8 }} />
                        </div>
                        <span className="text-[10px] text-muted-foreground">M{i + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-border p-5">
                  <p className="text-sm font-semibold">Recent activity</p>
                  <ul className="mt-4 space-y-3 text-xs">
                    {[
                      { n: "Adaeze O.", a: "₦5,000", s: "Paid" },
                      { n: "Tunde B.", a: "₦20,000", s: "Paid" },
                      { n: "Fatima B.", a: "₦2,500", s: "Partial" },
                    ].map((r) => (
                      <li key={r.n} className="flex items-center justify-between border-b border-border pb-2 last:border-0">
                        <span className="font-medium">{r.n}</span>
                        <span className="text-muted-foreground">{r.a}</span>
                        <span className="rounded-md bg-success/10 px-2 py-0.5 text-success">{r.s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* logos */}
          <div className="mt-16 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Trusted by cooperatives across Nigeria
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-semibold text-muted-foreground/70">
              <span>Balogun Market</span>
              <span>·</span>
              <span>Grace Chapel</span>
              <span>·</span>
              <span>Andela Alumni</span>
              <span>·</span>
              <span>Unilag Staff Co-op</span>
              <span>·</span>
              <span>Wuse Market Union</span>
            </div>
          </div>
        </div>
      </section>

      {/* Value prop */}
      <section id="features" className="border-t border-border bg-muted/40 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
              Everything your cooperative needs, in one place.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Replace notebooks, WhatsApp reminders and manual reconciliation with a
              transparent, automated savings platform.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Wallet, title: "Nomba Virtual Accounts", body: "Every member gets a unique virtual account. Contributions reconcile automatically the moment they pay." },
              { icon: Zap, title: "Instant reconciliation", body: "No more chasing bank alerts. Payments update contribution records in real time." },
              { icon: ShieldCheck, title: "Transparent records", body: "Every naira in and out is logged, exportable and auditable — building member trust." },
              { icon: Users, title: "Group management", body: "Create unlimited groups, set contribution cycles and manage members effortlessly." },
              { icon: BarChart3, title: "Beautiful analytics", body: "See collection rate, monthly trends and outstanding balances at a glance." },
              { icon: Bell, title: "Smart reminders", body: "Automated SMS & email nudges for upcoming and overdue contributions." },
            ].map((f) => (
              <div key={f.title} className="group rounded-2xl border border-border bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-card">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand text-ink">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-brand">
              Benefits of digitizing Ajo
            </span>
            <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
              From notebooks to a transparent savings engine.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Traditional Ajo is powerful — but it's manual, opaque and hard to scale.
              MyKolo brings the trust of your cooperative into the digital era.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Eliminate cash handling risks with virtual account payments",
                "Automatic contribution tracking — no more disputes",
                "Real-time visibility for every member and admin",
                "Beautiful monthly reports for members and boards",
                "Scale from 10 members to 10,000 without extra effort",
              ].map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-success" />
                  <span className="text-sm text-ink">{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link to="/register">
                <Button className="h-11 rounded-xl bg-ink px-5 text-white hover:bg-ink/90">
                  Start free <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl bg-ink p-8 text-white shadow-elevated">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-white/60">Virtual Account</p>
                  <p className="mt-1 text-sm font-medium">Balogun Market Traders</p>
                </div>
                <span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-ink">
                  Nomba
                </span>
              </div>
              <p className="mt-8 font-mono text-3xl tracking-widest">7048 219 043</p>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="text-white/70">Nomba MFB</span>
                <span className="font-medium">Adaeze Okafor</span>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-white/10 p-3 text-center">
                  <p className="text-xs text-white/60">Saved</p>
                  <p className="mt-1 text-lg font-bold">₦48k</p>
                </div>
                <div className="rounded-xl bg-white/10 p-3 text-center">
                  <p className="text-xs text-white/60">Cycles</p>
                  <p className="mt-1 text-lg font-bold">12/16</p>
                </div>
                <div className="rounded-xl bg-brand p-3 text-center text-ink">
                  <p className="text-xs opacity-70">On track</p>
                  <p className="mt-1 text-lg font-bold">96%</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-white p-4 shadow-card md:block">
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-success/10 text-success">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Contribution received</p>
                  <p className="text-xs text-muted-foreground">Tunde paid ₦5,000 · just now</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section id="for-who" className="border-t border-border bg-muted/40 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Built for every cooperative.</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Whether you run a market association or a corporate savings group, MyKolo fits your rhythm.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Store, title: "Market Associations", body: "Daily & weekly contribution circles for traders." },
              { icon: Church, title: "Churches & Faith Groups", body: "Monthly thrift and welfare savings." },
              { icon: Briefcase, title: "Employee Cooperatives", body: "Corporate savings and end-of-year payouts." },
              { icon: Building2, title: "Community Groups", body: "Neighborhood Ajo and welfare unions." },
            ].map((c) => (
              <div key={c.title} className="rounded-2xl border border-border bg-white p-6 shadow-soft">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-brand">
                  <c.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl rounded-3xl bg-ink p-10 text-center text-white md:p-16">
          <h2 className="mx-auto max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">
            Ready to modernize your Ajo?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            Set up your first cooperative group in under 3 minutes — no bank paperwork required.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/register">
              <Button size="lg" className="h-12 rounded-xl bg-brand px-6 text-ink hover:bg-brand/90 shadow-brand">
                Create Your Group <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="h-12 rounded-xl border-white/30 bg-transparent px-6 text-white hover:bg-white/10 hover:text-white">
                I already have an account
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-border py-24">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-center text-4xl font-bold tracking-tight">Frequently asked</h2>
          <div className="mt-12 divide-y divide-border">
            {[
              { q: "Is MyKolo a bank?", a: "No — MyKolo partners with Nomba, a licensed financial institution, to issue virtual accounts and process contributions." },
              { q: "How do contributions reconcile automatically?", a: "Each member gets a unique Nomba virtual account. When they pay in, the transaction webhook updates their contribution record instantly." },
              { q: "Can members withdraw at any time?", a: "Withdrawals follow the rules your cooperative sets — end-of-cycle payouts, on-demand withdrawals or scheduled disbursements." },
              { q: "What does it cost?", a: "MyKolo is free for cooperatives under 25 members. Larger groups pay a small monthly fee — no per-transaction charges." },
            ].map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between text-base font-semibold">
                  {f.q}
                  <span className="ml-4 text-brand transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-ink text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-ink font-black">M</div>
              <span className="text-lg font-bold">MyKolo</span>
            </div>
            <p className="mt-4 text-sm text-white/60">
              Modern cooperative savings for Nigeria, powered by Nomba virtual accounts.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold">Product</p>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              <li><a href="#features" className="hover:text-brand">Features</a></li>
              <li><a href="#benefits" className="hover:text-brand">Benefits</a></li>
              <li><Link to="/dashboard" className="hover:text-brand">Live demo</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold">Company</p>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              <li><a href="#" className="hover:text-brand">About</a></li>
              <li><a href="#" className="hover:text-brand">Contact</a></li>
              <li><a href="#" className="hover:text-brand">Careers</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold">Legal</p>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              <li><a href="#" className="hover:text-brand">Privacy</a></li>
              <li><a href="#" className="hover:text-brand">Terms</a></li>
              <li><a href="#" className="hover:text-brand">Security</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-white/50 md:flex-row">
            <p>© 2026 MyKolo Cooperative Technologies. All rights reserved.</p>
            <p>Powered by Nomba Virtual Accounts</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
