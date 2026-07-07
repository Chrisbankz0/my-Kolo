import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/Component/ui/button";
import { Input } from "@/Component/ui/input";
import { Label } from "@/Component/ui/label";
import { ArrowRight } from "lucide-react";
import { AuthShell } from "./login";

export const Route = createFileRoute("/forgot-password")({
  component: ForgotPage,
});

function ForgotPage() {
  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter your email and we'll send you a reset link."
    >
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <Input id="email" type="email" placeholder="you@mykolo.ng" className="h-11 rounded-xl" />
        </div>
        <Button type="submit" className="h-11 w-full rounded-xl bg-brand text-ink hover:bg-brand/90 shadow-brand">
          Send reset link <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Remembered?{" "}
          <Link to="/login" className="font-semibold text-ink hover:text-brand">
            Back to sign in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
