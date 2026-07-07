import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/Component/app-ui";
import { Button } from "@/Component/ui/button";
import { Copy, Share2, Download, QrCode, ShieldCheck, Zap, Info } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/virtual-account")({
  component: VirtualAccount,
});

// Decorative QR-like grid
function FakeQR() {
  const cells = Array.from({ length: 21 * 21 }, (_, i) => {
    const seed = (i * 2654435761) % 100;
    return seed > 55;
  });
  return (
    <div className="grid h-full w-full grid-cols-[repeat(21,minmax(0,1fr))] gap-[2px] p-3">
      {cells.map((on, i) => (
        <div key={i} className={`aspect-square rounded-[1px] ${on ? "bg-ink" : "bg-transparent"}`} />
      ))}
      {/* corners */}
      <div className="absolute left-3 top-3 h-14 w-14 rounded-md border-[6px] border-ink" />
      <div className="absolute right-3 top-3 h-14 w-14 rounded-md border-[6px] border-ink" />
      <div className="absolute bottom-3 left-3 h-14 w-14 rounded-md border-[6px] border-ink" />
    </div>
  );
}

function VirtualAccount() {
  const copy = (text: string) => {
    navigator.clipboard?.writeText(text);
    toast.success("Copied to clipboard");
  };

  return (
    <div>
      <PageHeader
        title="Virtual Account"
        subtitle="Your dedicated Nomba account for automated contribution reconciliation."
      />

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Card */}
        <div className="lg:col-span-3">
          <div className="relative overflow-hidden rounded-3xl bg-ink p-8 text-white shadow-elevated">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand/30 blur-3xl" />
            <div className="relative">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/50">Virtual Account</p>
                  <p className="mt-1 text-lg font-semibold">Adaeze Okafor</p>
                  <p className="text-xs text-white/60">Balogun Market Traders</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-ink font-black">N</div>
                  <span className="text-sm font-semibold">Nomba</span>
                </div>
              </div>

              <div className="mt-10">
                <p className="text-xs text-white/60">Account number</p>
                <div className="mt-2 flex items-center gap-3">
                  <p className="font-mono text-4xl font-bold tracking-widest">7048 219 043</p>
                  <button
                    onClick={() => copy("7048219043")}
                    className="rounded-lg bg-white/10 p-2 hover:bg-white/20"
                    aria-label="Copy account number"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-6">
                <div>
                  <p className="text-xs text-white/60">Bank</p>
                  <p className="mt-1 text-sm font-semibold">Nomba Microfinance Bank</p>
                </div>
                <div>
                  <p className="text-xs text-white/60">Account name</p>
                  <p className="mt-1 text-sm font-semibold">MyKolo / Adaeze Okafor</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button className="rounded-xl bg-brand text-ink hover:bg-brand/90">
                  <Share2 className="mr-2 h-4 w-4" /> Share account
                </Button>
                <Button variant="outline" className="rounded-xl border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
                  <Download className="mr-2 h-4 w-4" /> Download PDF
                </Button>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-6 card-soft p-6">
            <div className="flex items-center gap-2">
              <Info className="h-4 w-4 text-brand" />
              <p className="text-sm font-semibold">How to fund your contribution</p>
            </div>
            <ol className="mt-4 grid gap-4 md:grid-cols-3">
              {[
                { t: "Open your banking app", d: "Choose transfer to another bank." },
                { t: "Enter account details", d: "Bank: Nomba MFB · Account: 7048219043" },
                { t: "Complete the transfer", d: "Your contribution reconciles instantly." },
              ].map((s, i) => (
                <li key={i} className="rounded-2xl bg-muted p-4">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-xs font-bold text-brand">
                    {i + 1}
                  </span>
                  <p className="mt-3 text-sm font-semibold">{s.t}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* QR + info */}
        <div className="space-y-6 lg:col-span-2">
          <div className="card-soft p-6 text-center">
            <div className="mb-3 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              <QrCode className="h-4 w-4" /> Scan to pay
            </div>
            <div className="relative mx-auto aspect-square w-full max-w-xs overflow-hidden rounded-2xl border border-border bg-white">
              <FakeQR />
              <div className="absolute inset-1/2 -translate-x-1/2 -translate-y-1/2 grid h-12 w-12 place-items-center rounded-xl bg-brand text-ink font-black shadow-brand">
                M
              </div>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Point your bank app camera to scan and pay ₦5,000 instantly.
            </p>
          </div>

          <div className="card-soft p-6">
            <p className="text-sm font-semibold">Why virtual accounts?</p>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand text-ink">
                  <Zap className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-medium">Instant reconciliation</p>
                  <p className="text-xs text-muted-foreground">Payments log to your account in real time.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ink text-brand">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-medium">Fully secure</p>
                  <p className="text-xs text-muted-foreground">Powered by Nomba, a licensed MFB.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
