import { createFileRoute } from "@tanstack/react-router";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from "recharts";
import { formatFCFA } from "@/lib/format";

export const Route = createFileRoute("/analytics")({ component: AnalyticsPage });

const FUNNEL = [
  { step: "Visiteurs", count: 4800 },
  { step: "Inscrits", count: 1240 },
  { step: "KYC L2", count: 820 },
  { step: "Cycle rejoint", count: 420 },
  { step: "1er paiement", count: 380 },
  { step: "Cycle terminé", count: 230 },
];

const COHORTS = Array.from({ length: 12 }, (_, i) => ({
  week: `S${i + 1}`,
  revenue: Math.round(180000 + i * 22000 + Math.random() * 80000),
  cash: Math.round(80000 + i * 7000 + Math.random() * 40000),
}));

function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="mt-1 text-sm text-muted-foreground">Entonnoir de conversion et tendances</p>
      </header>

      <section className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
        <h2 className="mb-6 font-display text-lg font-semibold">Entonnoir de conversion</h2>
        <div className="space-y-3">
          {FUNNEL.map((s, i) => {
            const pct = (s.count / FUNNEL[0].count) * 100;
            const conv = i === 0 ? 100 : (s.count / FUNNEL[i - 1].count) * 100;
            return (
              <div key={s.step}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-semibold">{s.step}</span>
                  <span className="flex items-center gap-3">
                    <span className="tabular-nums">{s.count.toLocaleString("fr-SN")}</span>
                    <span className="text-xs text-muted-foreground tabular-nums">{conv.toFixed(0)}%</span>
                  </span>
                </div>
                <div className="h-8 rounded-2xl bg-border overflow-hidden">
                  <div className="h-full rounded-2xl bg-hero-gradient transition-all" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
          <h2 className="mb-4 font-display text-lg font-semibold">Revenus hebdomadaires</h2>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={COHORTS}>
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.52 0.09 184)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="oklch(0.52 0.09 184)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 90)" />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: "oklch(0.5 0.02 264)" }} />
                <YAxis tick={{ fontSize: 11, fill: "oklch(0.5 0.02 264)" }} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.01 90)", fontSize: 12 }} formatter={(v: number) => formatFCFA(v)} />
                <Area type="monotone" dataKey="revenue" stroke="oklch(0.52 0.09 184)" fill="url(#grad)" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
          <h2 className="mb-4 font-display text-lg font-semibold">Cash vs Cycle</h2>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={COHORTS}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 90)" />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: "oklch(0.5 0.02 264)" }} />
                <YAxis tick={{ fontSize: 11, fill: "oklch(0.5 0.02 264)" }} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.01 90)", fontSize: 12 }} formatter={(v: number) => formatFCFA(v)} />
                <Bar dataKey="cash" fill="oklch(0.74 0.09 70)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="revenue" fill="oklch(0.52 0.09 184)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
}
