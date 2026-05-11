import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, AlertTriangle, TrendingUp } from "lucide-react";
import { PAYMENTS, userById } from "@/data/mock";
import { PaymentStatusBadge, MethodBadge } from "@/components/admin/Badges";
import { formatFCFA, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { KPICard } from "@/components/admin/KPICard";

export const Route = createFileRoute("/payments")({ component: PaymentsPage });

const TYPES = ["all", "deposit", "installment", "cash"] as const;
const TYPE_LABELS: Record<(typeof TYPES)[number], string> = {
  all: "Tous", deposit: "Dépôts", installment: "Cotisations", cash: "Cash",
};

function PaymentsPage() {
  const [f, setF] = useState<(typeof TYPES)[number]>("all");
  const rows = PAYMENTS.filter(p => f === "all" || p.type === f);
  const total = rows.reduce((s, p) => s + p.amount, 0);

  const byMethod = PAYMENTS.reduce((acc, p) => {
    acc[p.method] = (acc[p.method] ?? 0) + p.amount;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Paiements</h1>
          <p className="mt-1 text-sm text-muted-foreground">Réconciliation et historique des transactions</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold hover:bg-secondary">
          <Download className="h-4 w-4" /> Export Excel
        </button>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard icon={TrendingUp} label="Encaissé ce mois" value={formatFCFA(total)} delta={{ value: 22, positive: true }} accent />
        <KPICard icon={TrendingUp} label="Wave" value={formatFCFA(byMethod["wave"] ?? 0)} />
        <KPICard icon={TrendingUp} label="Orange Money" value={formatFCFA(byMethod["orange-money"] ?? 0)} />
        <KPICard icon={AlertTriangle} label="Retards (>7j)" value={3} delta={{ value: 1, positive: false }} />
      </section>

      <nav className="flex gap-1 rounded-2xl border border-border/60 bg-card p-1 shadow-card w-fit">
        {TYPES.map(k => {
          const c = k === "all" ? PAYMENTS.length : PAYMENTS.filter(p => p.type === k).length;
          return (
            <button key={k} onClick={() => setF(k)} className={cn(
              "rounded-xl px-4 py-2 text-sm font-medium transition",
              f === k ? "bg-primary text-primary-foreground shadow-card" : "text-muted-foreground hover:text-foreground"
            )}>
              {TYPE_LABELS[k]} <span className="opacity-60">({c})</span>
            </button>
          );
        })}
      </nav>

      <div className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/50 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Utilisateur</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">Méthode</th>
                <th className="px-4 py-3 text-left">Référence</th>
                <th className="px-4 py-3 text-right">Montant</th>
                <th className="px-4 py-3 text-right">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {rows.map(p => {
                const u = userById(p.userId);
                return (
                  <tr key={p.id} className="transition hover:bg-secondary/30">
                    <td className="px-4 py-3 text-xs text-muted-foreground">{formatDate(p.paidAt)}</td>
                    <td className="px-4 py-3 font-medium">{u?.firstName} {u?.lastName}</td>
                    <td className="px-4 py-3 capitalize">{p.type}</td>
                    <td className="px-4 py-3"><MethodBadge method={p.method} /></td>
                    <td className="px-4 py-3 font-mono text-xs">{p.reference}</td>
                    <td className="px-4 py-3 text-right font-display font-bold tabular-nums">{formatFCFA(p.amount)}</td>
                    <td className="px-4 py-3 text-right"><PaymentStatusBadge status={p.status} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
