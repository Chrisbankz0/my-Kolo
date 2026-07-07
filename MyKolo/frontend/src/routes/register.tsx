import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/Component/ui/button";
import { Input } from "@/Component/ui/input";
import { Label } from "@/Component/ui/label";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { AuthShell } from "./login";
import { api, auth } from "@/Lib/api";

export const Route = createFileRoute("/register")({
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = e.currentTarget;
    const firstName = (form.elements.namedItem("first") as HTMLInputElement).value;
    const lastName = (form.elements.namedItem("last") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const phone = (form.elements.namedItem("phone") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;

    try {
      const res = await api.auth.register({
        name: `${firstName} ${lastName}`.trim(),
        email,
        phone,
        password,
      });
      auth.save(res.token, { name: res.name, email: res.email });
      navigate({ to: "/dashboard" });
    } catch (err: any) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your MyKolo account"
      subtitle="Start your cooperative in less than 3 minutes."
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="first">First name</Label>
            <Input id="first" name="first" placeholder="Adaeze" className="h-11 rounded-xl" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="last">Last name</Label>
            <Input id="last" name="last" placeholder="Okafor" className="h-11 rounded-xl" required />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" placeholder="you@mykolo.ng" className="h-11 rounded-xl" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone number</Label>
          <Input id="phone" name="phone" placeholder="+234 801 234 5678" className="h-11 rounded-xl" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" placeholder="Create a strong password" className="h-11 rounded-xl" required />
        </div>
        <p className="text-xs text-muted-foreground">
          By creating an account you agree to MyKolo's Terms and Privacy Policy.
        </p>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <Button
          type="submit"
          disabled={loading}
          className="h-11 w-full rounded-xl bg-brand text-ink hover:bg-brand/90 shadow-brand"
        >
          {loading ? "Creating account…" : <>Create account <ArrowRight className="ml-1 h-4 w-4" /></>}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Already a member?{" "}
          <Link to="/login" className="font-semibold text-ink hover:text-brand">
            Sign in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
