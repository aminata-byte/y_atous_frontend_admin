import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Plus, Pencil, Trash2, Filter } from "lucide-react";
import { CYCLES, PRODUCTS, productBySlug, userById, type Cycle, type CycleStatus, type PaymentFrequency } from "@/data/mock";
import { CycleStatusBadge } from "@/components/admin/Badges";
import { formatDate } from "@/lib/format";

export const Route = createFileRoute("/cycles")({ component: CyclesPage });

function CyclesPage() {
  const [rows, setRows] = useState(CYCLES);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<CycleStatus | "all">("all");
  const [productSlug, setProductSlug] = useState("all");
  const [freq, setFreq] = useState<PaymentFrequency | "all">("all");
  const [fillMin, setFillMin] = useState(0);
  const [open, setOpen] = useState<Cycle | "new" | null>(null);

  const filtered = useMemo(() => rows.filter(c => {
    if (status !== "all" && c.status !== status) return false;
    if (productSlug !== "all" && c.productSlug !== productSlug) return false;
    if (freq !== "all" && c.frequency !== freq) return false;
    const fill = (c.membersCount / c.groupSize) * 100;
    if (fill < fillMin) return false;
    if (q) {
      const p = productBySlug(c.productSlug);
      const s = (c.id + " " + (p?.name ?? "")).toLowerCase();
      if (!s.includes(q.toLowerCase())) return false;
    }
    return true;
  }), [rows, q, status, productSlug, freq, fillMin]);

  const remove = (id: string) => setRows(prev => prev.filter(c => c.id !== id));

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Cycles</h1>
          <p className="mt-1 text-sm text-muted-foreground">{filtered.length} sur {rows.length} cycles</p>
        </div>
        <button onClick={() => setOpen("new")} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-card hover:opacity-90">
          <Plus className="h-4 w-4" /> Créer un cycle
        </button>
      </header>

      <section className="rounded-3xl border border-border/60 bg-card p-4 shadow-card">
        <div className="flex items-center gap-2 mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <Filter className="h-3.5 w-3.5" /> Filtres avancés
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="ID ou produit…" className="h-10 w-full rounded-full border border-border bg-background pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
          </div>
          <select value={status} onChange={e => setStatus(e.target.value as never)} className="h-10 rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-primary">
            <option value="all">Tous statuts</option><option value="open">Ouvert</option><option value="active">Actif</option><option value="completed">Terminé</option><option value="cancelled">Annulé</option>
          </select>
          <select value={productSlug} onChange={e => setProductSlug(e.target.value)} className="h-10 rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-primary">
            <option value="all">Tous produits</option>
            {PRODUCTS.map(p => <option key={p.slug} value={p.slug}>{p.name}</option>)}
          </select>
          <select value={freq} onChange={e => setFreq(e.target.value as never)} className="h-10 rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-primary">
            <option value="all">Toutes fréquences</option><option value="weekly">Hebdomadaire</option><option value="semi-monthly">Bi-mensuel</option><option value="monthly">Mensuel</option>
          </select>
          <div className="flex items-center gap-2 rounded-full border border-border bg-background px-4 text-sm">
            <span className="text-xs text-muted-foreground whitespace-nowrap">Remplissage ≥ {fillMin}%</span>
            <input type="range" min={0} max={100} value={fillMin} onChange={e => setFillMin(+e.target.value)} className="flex-1" />
          </div>
        </div>
      </section>

      <section className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/50 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Cycle</th>
                <th className="px-4 py-3 text-left">Produit</th>
                <th className="px-4 py-3 text-left">Statut</th>
                <th className="px-4 py-3 text-left">Remplissage</th>
                <th className="px-4 py-3 text-left">Période</th>
                <th className="px-4 py-3 text-left">Prochain bénéf.</th>
                <th className="px-4 py-3 text-left">Démarré</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filtered.map(c => {
                const p = productBySlug(c.productSlug);
                const fill = Math.round((c.membersCount / c.groupSize) * 100);
                const next = c.beneficiaryOrder[c.currentPeriod] ? userById(c.beneficiaryOrder[c.currentPeriod]) : null;
                return (
                  <tr key={c.id} className="transition hover:bg-secondary/30">
                    <td className="px-4 py-3 font-mono text-xs">{c.id}</td>
                    <td className="px-4 py-3"><div className="flex items-center gap-2"><span className="text-xl">{p?.image}</span><span className="font-medium">{p?.name}</span></div></td>
                    <td className="px-4 py-3"><CycleStatusBadge status={c.status} /></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-20 rounded-full bg-border overflow-hidden">
                          <div className="h-full bg-hero-gradient" style={{ width: `${fill}%` }} />
                        </div>
                        <span className="text-xs font-semibold tabular-nums">{c.membersCount}/{c.groupSize}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs tabular-nums">{c.status === "active" ? `${c.currentPeriod} / ${c.groupSize - 1}` : "—"}</td>
                    <td className="px-4 py-3 text-xs">{next ? `${next.firstName} ${next.lastName}` : "—"}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{c.startDate ? formatDate(c.startDate) : "—"}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex gap-1">
                        <button onClick={() => setOpen(c)} className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-secondary"><Pencil className="h-3.5 w-3.5" /></button>
                        <button onClick={() => remove(c.id)} className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && <tr><td colSpan={8} className="px-4 py-12 text-center text-sm text-muted-foreground">Aucun cycle</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4 backdrop-blur-sm" onClick={() => setOpen(null)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-lg rounded-3xl bg-card p-6 shadow-glow">
            <h2 className="font-display text-lg font-semibold">{open === "new" ? "Nouveau cycle" : `Éditer ${open.id}`}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <select defaultValue={open !== "new" ? open.productSlug : ""} className="h-10 rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary">
                <option value="">Choisir produit…</option>
                {PRODUCTS.map(p => <option key={p.slug} value={p.slug}>{p.name}</option>)}
              </select>
              <select defaultValue={open !== "new" ? open.frequency : "weekly"} className="h-10 rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary">
                <option value="weekly">Hebdomadaire</option><option value="semi-monthly">Bi-mensuel</option><option value="monthly">Mensuel</option>
              </select>
              <input type="number" placeholder="Taille du groupe" defaultValue={open !== "new" ? open.groupSize : 6} className="h-10 rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary" />
              <select defaultValue={open !== "new" ? open.status : "open"} className="h-10 rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary">
                <option value="open">Ouvert</option><option value="active">Actif</option><option value="completed">Terminé</option><option value="cancelled">Annulé</option>
              </select>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setOpen(null)} className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold">Annuler</button>
              <button onClick={() => setOpen(null)} className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}