import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/settings")({ component: SettingsPage });

function SettingsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-bold tracking-tight">Paramètres</h1>
        <p className="mt-1 text-sm text-muted-foreground">Configuration métier et intégrations</p>
      </header>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card title="Seuils Tiers">
          <Row label="Bronze → Silver (score min)" defaultValue={61} />
          <Row label="Silver → Gold (score min)" defaultValue={81} />
        </Card>

        <Card title="Trust Score">
          <Row label="+ par paiement à l'heure" defaultValue={3} />
          <Row label="− par retard" defaultValue={5} />
        </Card>

        <Card title="Cycles">
          <Row label="Dépôt min autorisé (FCFA)" defaultValue={5000} />
          <Row label="Dépôt max autorisé (FCFA)" defaultValue={50000} />
        </Card>

        <Card title="Mode maintenance">
          <div className="flex items-center justify-between rounded-2xl bg-secondary/50 p-4">
            <div>
              <div className="font-semibold">App publique en pause</div>
              <div className="text-xs text-muted-foreground">Affiche un message à tous les visiteurs</div>
            </div>
            <Toggle />
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-secondary/50 p-4 mt-2">
            <div>
              <div className="font-semibold">Désactiver inscriptions</div>
              <div className="text-xs text-muted-foreground">Empêche la création de nouveaux comptes</div>
            </div>
            <Toggle />
          </div>
        </Card>
      </section>

      <section className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
        <h2 className="mb-4 font-display text-lg font-semibold">Intégrations Mobile Money</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {["Wave", "Orange Money", "Free Money"].map(p => (
            <div key={p} className="rounded-2xl border border-border/60 p-4">
              <div className="flex items-center justify-between">
                <div className="font-semibold">{p}</div>
                <span className="rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-semibold text-success">Connecté</span>
              </div>
              <input placeholder="URL callback…" className="mt-3 h-9 w-full rounded-xl border border-border bg-background px-3 text-xs outline-none focus:border-primary" />
              <button className="mt-2 w-full rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold hover:bg-primary hover:text-primary-foreground transition">
                Tester
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
      <h2 className="mb-4 font-display text-lg font-semibold">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

function Row({ label, defaultValue }: { label: string; defaultValue: number }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <label className="text-sm">{label}</label>
      <input type="number" defaultValue={defaultValue}
        className="h-10 w-32 rounded-xl border border-border bg-background px-3 text-sm tabular-nums outline-none focus:border-primary" />
    </div>
  );
}

function Toggle() {
  return (
    <label className="inline-flex h-6 w-11 cursor-pointer items-center rounded-full bg-border px-0.5 transition has-[:checked]:bg-primary">
      <input type="checkbox" className="peer sr-only" />
      <span className="h-5 w-5 rounded-full bg-white shadow-sm transition peer-checked:translate-x-5" />
    </label>
  );
}
