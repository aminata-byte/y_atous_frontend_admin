import { createFileRoute, Link } from "@tanstack/react-router";
import {
  TrendingUp, ShoppingCart, RefreshCcw, UserPlus, Clock, CircleCheck,
} from "lucide-react";
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, BarChart, Bar,
} from "recharts";
import { KPICard } from "@/components/admin/KPICard";
import { Avatar, OrderStatusBadge, CycleStatusBadge, MethodBadge } from "@/components/admin/Badges";
import { USERS, CYCLES, ORDERS, PAYMENTS, userById, productBySlug } from "@/data/mock";
import { formatFCFA, fromNow } from "@/lib/format";

export const Route = createFileRoute("/")({ component: Overview });

const REVENUE_30D = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  value: Math.round(120000 + Math.sin(i / 3) * 60000 + i * 4500 + Math.random() * 30000),
}));

const METHODS_DATA = [
  { name: "Wave", value: 58, color: "oklch(0.6 0.18 240)" },
  { name: "Orange Money", value: 28, color: "oklch(0.7 0.18 50)" },
  { name: "Free Money", value: 14, color: "oklch(0.6 0.22 27)" },
];

const CITY_DATA = [
  { city: "Dakar", members: 142 },
  { city: "Thiès", members: 64 },
  { city: "Saint-Louis", members: 38 },
  { city: "Mbour", members: 27 },
  { city: "Pikine", members: 23 },
];

const ONTIME_DATA = [
  { month: "Jan", ontime: 84, late: 12 },
  { month: "Fév", ontime: 91, late: 9 },
  { month: "Mar", ontime: 88, late: 14 },
  { month: "Avr", ontime: 95, late: 7 },
  { month: "Mai", ontime: 90, late: 11 },
];

function Overview() {
  const revenueMonth = PAYMENTS.reduce((s, p) => s + p.amount, 0);
  const cashOrders = ORDERS.filter(o => ["paid", "processing", "shipped"].includes(o.status)).length;
  const activeCycles = CYCLES.filter(c => c.status === "active").length;
  const openCycles = CYCLES.filter(c => c.status === "open").length;
  const newMembers = USERS.filter(u => Date.now() - new Date(u.joinedAt).getTime() < 7 * 86400000 * 30).length;
  const completed = CYCLES.filter(c => c.status === "completed").length;
  const started = CYCLES.filter(c => c.status !== "open").length;
  const completion = started ? Math.round((completed / started) * 100) : 0;

  const recentEvents = [
    ...ORDERS.slice(-3).map(o => ({
      ts: o.createdAt, kind: "order" as const, data: o,
    })),
    ...PAYMENTS.slice(-4).map(p => ({
      ts: p.paidAt, kind: "payment" as const, data: p,
    })),
    ...USERS.slice(-2).map(u => ({
      ts: u.joinedAt, kind: "user" as const, data: u,
    })),
  ].sort((a, b) => +new Date(b.ts) - +new Date(a.ts)).slice(0, 8);

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Tableau de bord</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Vue d'ensemble de l'activité Y'atous · {new Date().toLocaleDateString("fr-SN", { day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
        <button className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-card transition hover:opacity-90">
          Exporter le rapport
        </button>
      </header>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        <KPICard icon={TrendingUp} label="Revenus du mois" value={formatFCFA(revenueMonth)} delta={{ value: 18, positive: true }} accent />
        <KPICard icon={ShoppingCart} label="Commandes en cours" value={cashOrders} delta={{ value: 12, positive: true }} />
        <KPICard icon={RefreshCcw} label="Cycles actifs / ouverts" value={`${activeCycles} / ${openCycles}`} />
        <KPICard icon={UserPlus} label="Nouveaux membres (30j)" value={newMembers} delta={{ value: 8, positive: true }} />
        <KPICard icon={Clock} label="Paiements à recevoir" value={3} delta={{ value: 2, positive: false }} />
        <KPICard icon={CircleCheck} label="Taux complétion cycle" value={`${completion}%`} delta={{ value: 5, positive: true }} />
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-card lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Revenus — 30 derniers jours</h2>
            <span className="text-xs text-muted-foreground">FCFA</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={REVENUE_30D}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 90)" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "oklch(0.5 0.02 264)" }} />
                <YAxis tick={{ fontSize: 11, fill: "oklch(0.5 0.02 264)" }} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.01 90)", fontSize: 12 }}
                  formatter={(v: number) => formatFCFA(v)}
                />
                <Line type="monotone" dataKey="value" stroke="oklch(0.52 0.09 184)" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
          <h2 className="mb-4 font-display text-lg font-semibold">Méthodes de paiement</h2>
          <div className="h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={METHODS_DATA} dataKey="value" innerRadius={50} outerRadius={85} paddingAngle={3}>
                  {METHODS_DATA.map((d) => <Cell key={d.name} fill={d.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.01 90)", fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            {METHODS_DATA.map(m => (
              <li key={m.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: m.color }} />
                  {m.name}
                </span>
                <span className="font-semibold tabular-nums">{m.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
          <h2 className="mb-4 font-display text-lg font-semibold">Membres actifs par ville</h2>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={CITY_DATA} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 90)" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: "oklch(0.5 0.02 264)" }} />
                <YAxis dataKey="city" type="category" tick={{ fontSize: 11, fill: "oklch(0.5 0.02 264)" }} width={80} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.01 90)", fontSize: 12 }} />
                <Bar dataKey="members" fill="oklch(0.52 0.09 184)" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
          <h2 className="mb-4 font-display text-lg font-semibold">Ponctualité paiements</h2>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={ONTIME_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 90)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "oklch(0.5 0.02 264)" }} />
                <YAxis tick={{ fontSize: 11, fill: "oklch(0.5 0.02 264)" }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.01 90)", fontSize: 12 }} />
                <Bar dataKey="ontime" stackId="a" fill="oklch(0.62 0.18 145)" radius={[0, 0, 0, 0]} />
                <Bar dataKey="late" stackId="a" fill="oklch(0.6 0.22 27)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">Activité récente</h2>
          <Link to="/payments" className="text-sm font-semibold text-primary hover:underline">Tout voir →</Link>
        </div>
        <ul className="divide-y divide-border/60">
          {recentEvents.map((e, i) => {
            if (e.kind === "order") {
              const u = userById(e.data.userId);
              const p = productBySlug(e.data.productSlug);
              return (
                <li key={i} className="flex items-center gap-3 py-3">
                  <Avatar first={u?.firstName ?? "?"} last={u?.lastName ?? ""} size={36} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm">
                      <span className="font-semibold">{u?.firstName} {u?.lastName}</span> a commandé{" "}
                      <span className="font-semibold">{p?.name}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">{fromNow(e.ts)} · {formatFCFA(e.data.amount)}</div>
                  </div>
                  <OrderStatusBadge status={e.data.status} />
                </li>
              );
            }
            if (e.kind === "payment") {
              const u = userById(e.data.userId);
              return (
                <li key={i} className="flex items-center gap-3 py-3">
                  <Avatar first={u?.firstName ?? "?"} last={u?.lastName ?? ""} size={36} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm">
                      <span className="font-semibold">{u?.firstName} {u?.lastName}</span> a payé{" "}
                      <span className="font-semibold">{formatFCFA(e.data.amount)}</span>{" "}
                      <span className="text-muted-foreground">({e.data.type})</span>
                    </div>
                    <div className="text-xs text-muted-foreground">{fromNow(e.ts)} · {e.data.reference}</div>
                  </div>
                  <MethodBadge method={e.data.method} />
                </li>
              );
            }
            const u = e.data;
            return (
              <li key={i} className="flex items-center gap-3 py-3">
                <Avatar first={u.firstName} last={u.lastName} size={36} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm">
                    <span className="font-semibold">{u.firstName} {u.lastName}</span> s'est inscrit·e
                  </div>
                  <div className="text-xs text-muted-foreground">{fromNow(e.ts)} · {u.city}</div>
                </div>
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">Nouveau</span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
