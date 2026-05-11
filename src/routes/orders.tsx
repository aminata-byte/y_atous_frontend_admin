import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download } from "lucide-react";
import { ORDERS, userById, productBySlug, type OrderStatus } from "@/data/mock";
import { OrderStatusBadge, MethodBadge, Avatar } from "@/components/admin/Badges";
import { formatFCFA, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/orders")({ component: OrdersPage });

const STATUSES: (OrderStatus | "all")[] = ["all", "pending", "paid", "processing", "shipped", "delivered", "cancelled"];
const LABELS: Record<OrderStatus | "all", string> = {
  all: "Toutes", pending: "En attente", paid: "Payées", processing: "Préparation",
  shipped: "Expédiées", delivered: "Livrées", cancelled: "Annulées",
};

function OrdersPage() {
  const [f, setF] = useState<OrderStatus | "all">("all");
  const rows = ORDERS.filter(o => f === "all" || o.status === f);
  const total = rows.reduce((s, o) => s + o.amount, 0);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Commandes</h1>
          <p className="mt-1 text-sm text-muted-foreground">{rows.length} commandes · {formatFCFA(total)}</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold hover:bg-secondary">
          <Download className="h-4 w-4" /> Exporter CSV
        </button>
      </header>

      <nav className="flex flex-wrap gap-1 rounded-2xl border border-border/60 bg-card p-1 shadow-card w-fit">
        {STATUSES.map(k => {
          const c = k === "all" ? ORDERS.length : ORDERS.filter(o => o.status === k).length;
          return (
            <button key={k} onClick={() => setF(k)} className={cn(
              "rounded-xl px-3 py-1.5 text-sm font-medium transition",
              f === k ? "bg-primary text-primary-foreground shadow-card" : "text-muted-foreground hover:text-foreground"
            )}>
              {LABELS[k]} <span className="opacity-60">({c})</span>
            </button>
          );
        })}
      </nav>

      <div className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/50 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Commande</th>
                <th className="px-4 py-3 text-left">Client</th>
                <th className="px-4 py-3 text-left">Produit</th>
                <th className="px-4 py-3 text-right">Montant</th>
                <th className="px-4 py-3 text-left">Méthode</th>
                <th className="px-4 py-3 text-left">Statut</th>
                <th className="px-4 py-3 text-left">Mis à jour</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {rows.map(o => {
                const u = userById(o.userId);
                const p = productBySlug(o.productSlug);
                return (
                  <tr key={o.id} className="transition hover:bg-secondary/30">
                    <td className="px-4 py-3 font-mono text-xs">{o.id}</td>
                    <td className="px-4 py-3">
                      {u && (
                        <div className="flex items-center gap-2.5">
                          <Avatar first={u.firstName} last={u.lastName} size={32} />
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold">{u.firstName} {u.lastName}</div>
                            <div className="truncate text-xs text-muted-foreground">{u.phone}</div>
                          </div>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{p?.image}</span>
                        <span className="font-medium">{p?.name}</span>
                        {o.quantity > 1 && <span className="text-xs text-muted-foreground">×{o.quantity}</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right font-display font-bold tabular-nums">{formatFCFA(o.amount)}</td>
                    <td className="px-4 py-3"><MethodBadge method={o.paymentMethod} /></td>
                    <td className="px-4 py-3"><OrderStatusBadge status={o.status} /></td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{formatDate(o.updatedAt)}</td>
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
