import { createFileRoute } from "@tanstack/react-router";
import { PRODUCTS } from "@/data/mock";
import { formatFCFA } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products")({ component: ProductsPage });

function ProductsPage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Catalogue</h1>
          <p className="mt-1 text-sm text-muted-foreground">{PRODUCTS.length} produits référencés</p>
        </div>
        <button className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-card hover:opacity-90">
          + Nouveau produit
        </button>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {PRODUCTS.map(p => (
          <article key={p.slug} className="rounded-3xl border border-border/60 bg-card p-5 shadow-card transition hover:-translate-y-0.5">
            <div className="flex items-start justify-between">
              <span className="text-5xl">{p.image}</span>
              <span className={cn(
                "rounded-full px-2.5 py-0.5 text-xs font-semibold",
                p.active ? "bg-success/15 text-success" : "bg-secondary text-muted-foreground"
              )}>
                {p.active ? "Actif" : "Inactif"}
              </span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-tight">{p.name}</h3>
            <p className="text-xs text-muted-foreground">{p.category}</p>
            <div className="mt-3 font-display text-2xl font-bold tabular-nums">{formatFCFA(p.price)}</div>
            <div className="mt-2 flex flex-wrap gap-1">
              {p.tags.slice(0, 3).map(t => (
                <span key={t} className="rounded-full bg-warm/20 px-2 py-0.5 text-[10px] font-semibold text-warm-foreground uppercase tracking-wider">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
              <span className="capitalize">{p.saleMode === "both" ? "Cash + Cycle" : p.saleMode}</span>
              {p.saleMode !== "cash" && <span>{p.groupSize} membres</span>}
            </div>
            <button className="mt-4 w-full rounded-full bg-secondary px-4 py-2 text-sm font-semibold transition hover:bg-primary hover:text-primary-foreground">
              Éditer
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
