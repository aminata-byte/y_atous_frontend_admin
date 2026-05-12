import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Package, MapPin, CreditCard, Plus } from "lucide-react";
import { ORDERS, userById, productBySlug, ticketsByOrder, type OrderStatus } from "@/data/mock";
import { Avatar, OrderStatusBadge, MethodBadge } from "@/components/admin/Badges";
import { formatFCFA, formatDate } from "@/lib/format";

export const Route = createFileRoute("/orders/$id")({
  component: OrderDetail,
  loader: ({ params }) => {
    const order = ORDERS.find(o => o.id === params.id);
    if (!order) throw notFound();
    return { order };
  },
});

const STATUSES: OrderStatus[] = ["pending", "paid", "processing", "shipped", "delivered", "cancelled"];

function OrderDetail() {
  const { order: initial } = Route.useLoaderData();
  const [order, setOrder] = useState(initial);
  const user = userById(order.userId);
  const product = productBySlug(order.productSlug);
  const tickets = ticketsByOrder(order.id);

  return (
    <div className="space-y-6">
      <Link to="/orders" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Retour aux commandes
      </Link>

      <header className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-muted-foreground">{order.id}</div>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight">Commande {product?.name}</h1>
            <div className="mt-2 flex items-center gap-3">
              <OrderStatusBadge status={order.status} />
              <span className="text-sm text-muted-foreground">Créée le {formatDate(order.createdAt)}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Montant</div>
            <div className="font-display text-3xl font-bold tabular-nums">{formatFCFA(order.amount)}</div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <label className="text-sm font-semibold">Changer le statut :</label>
          <select value={order.status} onChange={(e) => setOrder({ ...order, status: e.target.value as OrderStatus, updatedAt: new Date().toISOString() })}
            className="h-10 rounded-full border border-border bg-background px-4 text-sm font-semibold outline-none focus:border-primary">
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <button className="rounded-full bg-success/15 px-4 py-2 text-sm font-semibold text-success hover:bg-success hover:text-success-foreground transition">
            Sauvegarder
          </button>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-3xl border border-border/60 bg-card p-6 shadow-card lg:col-span-2">
          <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold"><Package className="h-5 w-5 text-primary" /> Produit</h2>
          {product && (
            <div className="flex items-start gap-4">
              <span className="text-6xl">{product.image}</span>
              <div className="flex-1">
                <h3 className="font-display text-xl font-bold">{product.name}</h3>
                <p className="text-xs text-muted-foreground">{product.category}</p>
                <p className="mt-2 text-sm">{product.description}</p>
                <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
                  <Stat label="Prix unitaire" value={formatFCFA(product.price)} />
                  <Stat label="Quantité" value={`× ${order.quantity}`} />
                  <Stat label="Type" value={order.type === "cash" ? "Cash" : "Cycle"} />
                </div>
              </div>
            </div>
          )}
        </section>

        <section className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
          <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold"><MapPin className="h-5 w-5 text-primary" /> Client</h2>
          {user && (
            <Link to="/users/$id" params={{ id: user.id }} className="flex items-center gap-3 rounded-2xl bg-secondary/40 p-3 transition hover:bg-secondary">
              <Avatar first={user.firstName} last={user.lastName} size={44} />
              <div className="min-w-0">
                <div className="truncate font-semibold">{user.firstName} {user.lastName}</div>
                <div className="truncate text-xs text-muted-foreground">{user.phone}</div>
                <div className="truncate text-xs text-muted-foreground">{user.city}</div>
              </div>
            </Link>
          )}
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground"><CreditCard className="h-4 w-4" /> Paiement</div>
            <div className="flex items-center justify-between"><MethodBadge method={order.paymentMethod} /><span className="font-mono text-xs">{order.paymentRef}</span></div>
          </div>
        </section>
      </div>

      <section className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">Tickets SAV ({tickets.length})</h2>
          <Link to="/sav" className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
            <Plus className="h-4 w-4" /> Ouvrir un ticket SAV
          </Link>
        </div>
        {tickets.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">Aucun ticket SAV pour cette commande</p>
        ) : (
          <ul className="divide-y divide-border/60">
            {tickets.map(t => (
              <li key={t.id} className="flex items-center justify-between py-3">
                <div>
                  <div className="font-semibold">{t.subject}</div>
                  <div className="text-xs text-muted-foreground">{t.id} · {t.priority} · {t.status}</div>
                </div>
                <Link to="/sav" className="text-sm font-semibold text-primary hover:underline">Voir →</Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-secondary/50 p-3">
      <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 font-semibold">{value}</div>
    </div>
  );
}