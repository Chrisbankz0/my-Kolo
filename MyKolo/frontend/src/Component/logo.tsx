import { Link } from "@tanstack/react-router";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`}>
      <div className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-ink font-black shadow-brand">
        M
      </div>
      <span className="text-lg font-bold tracking-tight text-ink">MyKolo</span>
    </Link>
  );
}
