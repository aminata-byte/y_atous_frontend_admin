import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plus, Pencil, Trash2, Tag as TagIcon, Search, Power } from "lucide-react";
import { PRODUCTS, PROMOTIONS, type Product, type Promotion } from "@/data/mock";
import { formatFCFA } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products")({ component: ProductsPage });

function ProductsPage() {
  const [items, setItems] = useState(PRODUCTS);
  const [promos, setPromos] = useState(PROMOTIONS);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [edit, setEdit] = useState<Product | "new" | null>(null);
  const [promoFor, setPromoFor] = useState<Product | null>(null);

  const filtered = useMemo(() => items.filter(p =>
    (cat === "all" || p.category === cat) &&
    (!q || p.name.toLowerCase().includes(q.toLowerCase()))
  ), [items, q, cat]);

  const toggleActive = (slug: string) =>
    setItems(prev => prev.map(p => p.slug === slug ? { ...p, active: !p.active } : p));

  const remove = (slug: string) => {
    setItems(prev => prev.filter(p => p.slug !== slug));
    setPromos(prev => prev.filter(p => p.productSlug !== slug));
  };

  const savePromo = (data: Promotion) => {
    setPromos(prev => [...prev.filter(p => p.productSlug !== data.productSlug), data]);
    setPromoFor(null);
  };

  const removePromo = (slug: string) => setPromos(prev => prev.filter(p => p.productSlug !== slug));

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Catalogue</h1>
          <p className="mt-1 text-sm text-muted-foreground">{filtered.length} sur {items.length} produits · {promos.length} promo actives</p>
        </div>
        <button onClick={() => setEdit("new")} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-card hover:opacity-90">
          <Plus className="h-4 w-4" /> Nouveau produit
        </button>
      </header>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Rechercher un produit…" className="h-10 w-full rounded-full border border-border bg-card pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
        </div>
        <select value={cat} onChange={e => setCat(e.target.value)} className="h-10 rounded-full border border-border bg-card px-4 text-sm outline-none focus:border-primary">
          <option value="all">Toutes catégories</option><option>Cuisine & Maison</option><option>Mode & Accessoires</option><option>Petite Électronique</option>
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map(p => {
          const promo = promos.find(x => x.productSlug === p.slug);
          const finalPrice = promo ? Math.round(p.price * (1 - promo.discountPct / 100)) : p.price;
          return (
            <article key={p.slug} className="relative rounded-3xl border border-border/60 bg-card p-5 shadow-card transition hover:-translate-y-0.5">
              {promo && (
                <span className="absolute -top-2 -left-2 rounded-full bg-destructive px-2.5 py-0.5 text-xs font-bold text-destructive-foreground shadow-card">−{promo.discountPct}%</span>
              )}
              <div className="flex items-start justify-between">
                <span className="text-5xl">{p.image}</span>
                <button onClick={() => toggleActive(p.slug)} className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold",
                  p.active ? "bg-success/15 text-success" : "bg-secondary text-muted-foreground")}>
                  <Power className="h-3 w-3" /> {p.active ? "Actif" : "Inactif"}
                </button>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold leading-tight">{p.name}</h3>
              <p className="text-xs text-muted-foreground">{p.category}</p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold tabular-nums">{formatFCFA(finalPrice)}</span>
                {promo && <span className="text-xs text-muted-foreground line-through">{formatFCFA(p.price)}</span>}
              </div>
              <div className="mt-4 flex flex-wrap gap-1">
                <button onClick={() => setEdit(p)} className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold hover:bg-primary hover:text-primary-foreground">
                  <Pencil className="h-3 w-3" /> Éditer
                </button>
                <button onClick={() => setPromoFor(p)} className="inline-flex items-center gap-1 rounded-full bg-warm/20 px-3 py-1.5 text-xs font-semibold text-warm-foreground hover:bg-warm hover:text-white">
                  <TagIcon className="h-3 w-3" /> {promo ? "Promo" : "+ Promo"}
                </button>
                {promo && <button onClick={() => removePromo(p.slug)} className="rounded-full bg-secondary px-2 py-1.5 text-xs hover:bg-destructive/10 hover:text-destructive">×</button>}
                <button onClick={() => remove(p.slug)} className="ml-auto inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-3 w-3" /></button>
              </div>
            </article>
          );
        })}
      </div>

      {edit && (
        <Modal onClose={() => setEdit(null)} title={edit === "new" ? "Nouveau produit" : `Éditer ${edit.name}`}>
          <div className="grid gap-3 sm:grid-cols-2">
            <input placeholder="Nom" defaultValue={edit !== "new" ? edit.name : ""} className="h-10 rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary" />
            <input placeholder="Émoji" defaultValue={edit !== "new" ? edit.image : ""} className="h-10 rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary" />
            <select defaultValue={edit !== "new" ? edit.category : ""} className="h-10 rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary">
              <option>Cuisine & Maison</option><option>Mode & Accessoires</option><option>Petite Électronique</option>
            </select>
            <select defaultValue={edit !== "new" ? edit.saleMode : "both"} className="h-10 rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary">
              <option value="cash">Cash uniquement</option><option value="cycle">Cycle uniquement</option><option value="both">Cash + Cycle</option>
            </select>
            <input type="number" placeholder="Prix (FCFA)" defaultValue={edit !== "new" ? edit.price : ""} className="h-10 rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary" />
            <input type="number" placeholder="Taille groupe" defaultValue={edit !== "new" ? edit.groupSize : ""} className="h-10 rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary" />
            <textarea placeholder="Description" defaultValue={edit !== "new" ? edit.description : ""} className="sm:col-span-2 min-h-20 rounded-xl border border-border bg-background p-3 text-sm outline-none focus:border-primary" />
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <button onClick={() => setEdit(null)} className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold">Annuler</button>
            <button onClick={() => setEdit(null)} className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Enregistrer</button>
          </div>
        </Modal>
      )}

      {promoFor && (
        <Modal onClose={() => setPromoFor(null)} title={`Promotion · ${promoFor.name}`}>
          <PromoForm product={promoFor} initial={promos.find(x => x.productSlug === promoFor.slug)} onSave={savePromo} />
        </Modal>
      )}
    </div>
  );
}

function Modal({ children, onClose, title }: { children: React.ReactNode; onClose: () => void; title: string }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4 backdrop-blur-sm" onClick={onClose}>
      <div onClick={e => e.stopPropagation()} className="w-full max-w-lg rounded-3xl bg-card p-6 shadow-glow">
        <h2 className="mb-4 font-display text-lg font-semibold">{title}</h2>
        {children}
      </div>
    </div>
  );
}

function PromoForm({ product, initial, onSave }: { product: Product; initial?: Promotion; onSave: (p: Promotion) => void }) {
  const [pct, setPct] = useState(initial?.discountPct ?? 10);
  const [start, setStart] = useState(initial?.startsAt.slice(0, 10) ?? new Date().toISOString().slice(0, 10));
  const [end, setEnd] = useState(initial?.endsAt.slice(0, 10) ?? new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10));
  return (
    <div>
      <div className="mb-3 rounded-2xl bg-secondary/50 p-3 text-sm">
        Prix initial: <strong>{formatFCFA(product.price)}</strong> → après promo:{" "}
        <strong className="text-success">{formatFCFA(Math.round(product.price * (1 - pct / 100)))}</strong>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-sm">Réduction (%)<input type="number" min={1} max={90} value={pct} onChange={e => setPct(+e.target.value)} className="mt-1 h-10 w-full rounded-xl border border-border bg-background px-3 text-sm" /></label>
        <label className="text-sm">Début<input type="date" value={start} onChange={e => setStart(e.target.value)} className="mt-1 h-10 w-full rounded-xl border border-border bg-background px-3 text-sm" /></label>
        <label className="text-sm">Fin<input type="date" value={end} onChange={e => setEnd(e.target.value)} className="mt-1 h-10 w-full rounded-xl border border-border bg-background px-3 text-sm" /></label>
      </div>
      <div className="mt-5 flex justify-end gap-2">
        <button onClick={() => onSave({ productSlug: product.slug, discountPct: pct, startsAt: new Date(start).toISOString(), endsAt: new Date(end).toISOString() })}
          className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Activer la promo</button>
      </div>
    </div>
  );
}