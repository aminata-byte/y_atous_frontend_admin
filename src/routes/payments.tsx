import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Download, AlertTriangle, TrendingUp, Filter, Search } from "lucide-react";
import { PAYMENTS, userById, type PaymentMethod, type PaymentStatus, type PaymentType } from "@/data/mock";
import { PaymentStatusBadge, MethodBadge, Avatar } from "@/components/admin/Badges";
import { formatFCFA, formatDate } from "@/lib/format";
import { KPICard } from "@/components/admin/KPICard";

export const Route = createFileRoute("/payments")({ component: PaymentsPage });

function PaymentsPage() {
  const [q, setQ] = useState("");
  const [type, setType] = useState<PaymentType | "all">("all");
  const [method, setMethod] = useState<PaymentMethod | "all">("all");
  const [status, setStatus] = useState<PaymentStatus | "all">("all");

  const rows = useMemo(() => PAYMENTS.filter(p => {
    if (type !== "all" && p.type !== type) return false;
    if (method !== "all" && p.method !== method) return false;
    if (status !== "all" && p.status !== status) return false;
    if (q) {
      const u = userById(p.userId);
      const s = (p.reference + " " + (u?.firstName ?? "") + " " + (u?.lastName ?? "")).toLowerCase();
      if (!s.includes(q.toLowerCase())) return false;
    }
    return true;
  }), [q, type, method, status]);

  const total = rows.reduce((s, p) => s + p.amount, 0);
  const byMethod = PAYMENTS.reduce((acc, p) => {
    acc[p.method] = (acc[p.method] ?? 0) + p.amount;
    return acc;
  }, {} as Record<string, number>);

  const exportCSV = () => {
    const header = ["id", "userId", "type", "method", "reference", "amount", "status", "paidAt"].join(",");
    const body = rows.map(p => [p.id, p.userId, p.type, p.method, p.reference, p.amount, p.status, p.paidAt].join(",")).join("\n");
    const blob = new Blob([header + "\n" + body], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `paiements-${Date.now()}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Paiements</h1>
          <p className="mt-1 text-sm text-muted-foreground">{rows.length} transactions · {formatFCFA(total)}</p>
        </div>
        <button onClick={exportCSV} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold hover:bg-secondary">
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard icon={TrendingUp} label="Encaissé" value={formatFCFA(total)} delta={{ value: 22, positive: true }} accent />
        <KPICard icon={TrendingUp} label="Wave" value={formatFCFA(byMethod["wave"] ?? 0)} />
        <KPICard icon={TrendingUp} label="Orange Money" value={formatFCFA(byMethod["orange-money"] ?? 0)} />
        <KPICard icon={AlertTriangle} label="Retards (>7j)" value={3} delta={{ value: 1, positive: false }} />
      </section>

      <section className="rounded-3xl border border-border/60 bg-card p-4 shadow-card">
        <div className="flex items-center gap-2 mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <Filter className="h-3.5 w-3.5" /> Filtres
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Référence, nom utilisateur…" className="h-10 w-full rounded-full border border-border bg-background pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
          </div>
          <select value={type} onChange={e => setType(e.target.value as never)} className="h-10 rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-primary">
            <option value="all">Tous types</option><option value="deposit">Dépôt</option><option value="installment">Cotisation</option><option value="cash">Cash</option>
          </select>
          <select value={method} onChange={e => setMethod(e.target.value as never)} className="h-10 rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-primary">
            <option value="all">Toutes méthodes</option><option value="wave">Wave</option><option value="orange-money">Orange Money</option><option value="free-money">Free Money</option>
          </select>
          <select value={status} onChange={e => setStatus(e.target.value as never)} className="h-10 rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-primary">
            <option value="all">Tous statuts</option><option value="completed">Reçu</option><option value="pending">En attente</option><option value="failed">Échec</option>
          </select>
        </div>
      </section>

      <section className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-card">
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
                    <td className="px-4 py-3">
                      {u && (
                        <Link to="/users/$id" params={{ id: u.id }} className="flex items-center gap-2.5 hover:text-primary">
                          <Avatar first={u.firstName} last={u.lastName} size={28} />
                          <span className="font-semibold">{u.firstName} {u.lastName}</span>
                        </Link>
                      )}
                    </td>
                    <td className="px-4 py-3 capitalize">{p.type}</td>
                    <td className="px-4 py-3"><MethodBadge method={p.method} /></td>
                    <td className="px-4 py-3 font-mono text-xs">{p.reference}</td>
                    <td className="px-4 py-3 text-right font-display font-bold tabular-nums">{formatFCFA(p.amount)}</td>
                    <td className="px-4 py-3 text-right"><PaymentStatusBadge status={p.status} /></td>
                  </tr>
                );
              })}
              {rows.length === 0 && <tr><td colSpan={7} className="px-4 py-12 text-center text-sm text-muted-foreground">Aucun paiement</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}