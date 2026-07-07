import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/Component/ui/button";
import { Input } from "@/Component/ui/input";
import { Label } from "@/Component/ui/label";
import { Logo } from "@/Component/logo";
import { ArrowRight, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { useState, type ReactNode } from "react";
import { api, auth } from "@/Lib/api";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2">
      <div className="flex flex-col justify-between p-8 lg:p-12">
        <Logo />
        <div className="mx-auto w-full max-w-md">
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
        <p className="text-xs text-muted-foreground">© 2026 MyKolo · Powered by Nomba</p>
      </div>

      <div className="relative hidden overflow-hidden bg-ink lg:block">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-brand" />
            Powered by Nomba Virtual Accounts
          </span>
          <div>
            <h2 className="text-4xl font-bold leading-tight">
              Cooperative savings, <br />
              <span className="text-brand">reimagined for Nigeria.</span>
            </h2>
            <p className="mt-4 max-w-md text-white/70">
              Automate contributions, reconcile payments instantly and manage your Ajo
              transparently — from anywhere.
            </p>
            <div className="mt-10 grid gap-4">
              {[
                { icon: Wallet, t: "Virtual accounts for every member" },
                { icon: ShieldCheck, t: "Bank-grade security & audit logs" },
                { icon: Sparkles, t: "Beautiful analytics for your group" },
              ].map((f) => (
                <div key={f.t} className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-ink">
                    <f.icon className="h-4 w-4" />
                  </div>
                  <p className="text-sm">{f.t}</p>
                </div>
              ))}
            </div>
          </div>
          <blockquote className="rounded-2xl bg-white/5 p-5 text-sm text-white/80 backdrop-blur">
            "We digitized 240 members in a week. Zero disputes since we moved to MyKolo."
            <footer className="mt-3 text-xs text-white/50">— Mrs. Adeyemi, Balogun Market Union</footer>
          </blockquote>
        </div>
      </div>
    </div>
  );
}

function LoginPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;

    try {
      const res = await api.auth.login({ email, password });
      auth.save(res.token, { name: res.name, email: res.email });
      navigate({ to: "/dashboard" });
    } catch (err: any) {
      setError(err.message || "Login failed. Check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to manage your cooperative savings.">
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <Input id="email" name="email" type="email" placeholder="you@mykolo.ng" className="h-11 rounded-xl" required />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link to="/forgot-password" className="text-xs font-medium text-ink hover:text-brand">
              Forgot password?
            </Link>
          </div>
          <Input id="password" name="password" type="password" placeholder="••••••••" className="h-11 rounded-xl" required />
        </div>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <Button
          type="submit"
          disabled={loading}
          className="h-11 w-full rounded-xl bg-brand text-ink hover:bg-brand/90 shadow-brand"
        >
          {loading ? "Signing in…" : <>Sign in <ArrowRight className="ml-1 h-4 w-4" /></>}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link to="/register" className="font-semibold text-ink hover:text-brand">
            Create one
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
