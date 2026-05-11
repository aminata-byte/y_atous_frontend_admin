import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CYCLES, productBySlug, userById } from "@/data/mock";
import { CycleStatusBadge } from "@/components/admin/Badges";
import { fromNow } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/cycles")({ component: CyclesPage });

const FILTERS = ["all", "open", "active", "completed", "cancelled"] as const;
const LABELS: Record<(typeof FILTERS)[number], string> = {
  all: "Tous", open: "Ouverts", active: "Actifs", completed: "Terminés", cancelled: "Annulés",
};

function CyclesPage() {
  const [f, setF] = useState<(typeof FILTERS)[number]>("all");
  const rows = CYCLES.filter(c => f === "all" || c.status === f);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Cycles</h1>
          <p className="mt-1 text-sm text-muted-foreground">{CYCLES.length} cycles au total</p>
        </div>
        <button className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-card hover:opacity-90">
          + Créer un cycle
        </button>
      </header>

      <nav className="flex gap-1 rounded-2xl border border-border/60 bg-card p-1 shadow-card w-fit">
        {FILTERS.map(k => {
          const count = k === "all" ? CYCLES.length : CYCLES.filter(c => c.status === k).length;
          return (
            <button key={k} onClick={() => setF(k)} className={cn(
              "rounded-xl px-4 py-2 text-sm font-medium transition",
              f === k ? "bg-primary text-primary-foreground shadow-card" : "text-muted-foreground hover:text-foreground"
            )}>
              {LABELS[k]} <span className="opacity-60">({count})</span>
            </button>
          );
        })}
      </nav>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {rows.map(c => {
          const p = productBySlug(c.productSlug);
          const fillPct = (c.membersCount / c.groupSize) * 100;
          const periodPct = c.currentPeriod && c.groupSize ? (c.currentPeriod / (c.groupSize - 1)) * 100 : 0;
          const next = c.beneficiaryOrder[c.currentPeriod] ? userById(c.beneficiaryOrder[c.currentPeriod]) : null;

          return (
            <article key={c.id} className="rounded-3xl border border-border/60 bg-card p-6 shadow-card transition hover:-translate-y-0.5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{p?.image}</span>
                  <div>
                    <div className="font-display text-lg font-semibold leading-tight">{p?.name}</div>
                    <div className="text-xs text-muted-foreground">{c.id} · {fromNow(c.createdAt)}</div>
                  </div>
                </div>
                <CycleStatusBadge status={c.status} />
              </div>

              <div className="mt-5 space-y-3">
                <div>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-muted-foreground">Remplissage</span>
                    <span className="font-semibold tabular-nums">{c.membersCount} / {c.groupSize}</span>
                  </div>
                  <div className="h-2 rounded-full bg-border overflow-hidden">
                    <div className="h-full bg-hero-gradient transition-all" style={{ width: `${fillPct}%` }} />
                  </div>
                </div>
                {c.status === "active" && (
                  <div>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-muted-foreground">Période</span>
                      <span className="font-semibold tabular-nums">{c.currentPeriod} / {c.groupSize - 1}</span>
                    </div>
                    <div className="h-2 rounded-full bg-border overflow-hidden">
                      <div className="h-full bg-success transition-all" style={{ width: `${periodPct}%` }} />
                    </div>
                  </div>
                )}
              </div>

              {next && (
                <div className="mt-4 rounded-2xl bg-secondary/50 p-3">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Prochain bénéficiaire</div>
                  <div className="mt-0.5 text-sm font-semibold">{next.firstName} {next.lastName}</div>
                </div>
              )}

              <div className="mt-4 flex gap-2">
                <button className="flex-1 rounded-full bg-secondary px-4 py-2 text-sm font-semibold transition hover:bg-primary hover:text-primary-foreground">Gérer</button>
                {c.status === "active" && (
                  <button className="rounded-full bg-success/15 px-4 py-2 text-sm font-semibold text-success hover:bg-success hover:text-success-foreground transition">Période suivante</button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
