import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { UsersRound, Shield, Plus, Pencil, Trash2 } from "lucide-react";
import { TEAM, type TeamMember, type AdminRole } from "@/data/mock";
import { Avatar } from "@/components/admin/Badges";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/team")({ component: TeamPage });

const ROLE_LABELS: Record<AdminRole, string> = {
  "super-admin": "Super Admin",
  admin: "Administrateur",
  ops: "Opérations",
  support: "Support",
  finance: "Finance",
  moderator: "Modérateur",
};

const ROLE_TONE: Record<AdminRole, string> = {
  "super-admin": "bg-hero-gradient text-primary-foreground",
  admin: "bg-primary/10 text-primary",
  ops: "bg-success/15 text-success",
  support: "bg-sky-100 text-sky-700",
  finance: "bg-warm/20 text-warm-foreground",
  moderator: "bg-secondary text-muted-foreground",
};

const PERMS: { role: AdminRole; perms: string[] }[] = [
  { role: "super-admin", perms: ["Tout"] },
  { role: "admin", perms: ["Utilisateurs", "Cycles", "Commandes", "Produits", "KYC", "Paramètres"] },
  { role: "ops", perms: ["Cycles", "Commandes", "SAV"] },
  { role: "support", perms: ["Utilisateurs (lecture)", "SAV", "Messages"] },
  { role: "finance", perms: ["Paiements", "Remboursements", "Analytics"] },
  { role: "moderator", perms: ["KYC", "Fraudes"] },
];

function TeamPage() {
  const [team, setTeam] = useState(TEAM);
  const [open, setOpen] = useState<TeamMember | "new" | null>(null);

  const toggleActive = (id: string) =>
    setTeam(prev => prev.map(m => m.id === id ? { ...m, active: !m.active } : m));

  const remove = (id: string) => setTeam(prev => prev.filter(m => m.id !== id));

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight flex items-center gap-3">
            <UsersRound className="h-7 w-7 text-primary" /> Équipe Y'atous
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{team.length} membres · gestion des rôles & accès</p>
        </div>
        <button onClick={() => setOpen("new")} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-card hover:opacity-90">
          <Plus className="h-4 w-4" /> Ajouter un membre
        </button>
      </header>

      <section className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/50 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Membre</th>
                <th className="px-4 py-3 text-left">Rôle</th>
                <th className="px-4 py-3 text-left">2FA</th>
                <th className="px-4 py-3 text-left">Statut</th>
                <th className="px-4 py-3 text-left">Dernière connexion</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {team.map(m => (
                <tr key={m.id} className="transition hover:bg-secondary/30">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar first={m.firstName} last={m.lastName} />
                      <div>
                        <div className="font-semibold">{m.firstName} {m.lastName}</div>
                        <div className="text-xs text-muted-foreground">{m.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold", ROLE_TONE[m.role])}>
                      <Shield className="h-3 w-3" /> {ROLE_LABELS[m.role]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold",
                      m.twoFA ? "bg-success/15 text-success" : "bg-warm/20 text-warm-foreground")}>
                      {m.twoFA ? "Activée" : "Désactivée"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => toggleActive(m.id)} className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold",
                      m.active ? "bg-success/15 text-success" : "bg-secondary text-muted-foreground")}>
                      {m.active ? "Actif" : "Suspendu"}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{formatDate(m.lastLogin)}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1">
                      <button onClick={() => setOpen(m)} className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-secondary"><Pencil className="h-3.5 w-3.5" /></button>
                      <button onClick={() => remove(m.id)} className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
        <h2 className="mb-4 font-display text-lg font-semibold">Matrice des permissions</h2>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {PERMS.map(p => (
            <div key={p.role} className="rounded-2xl border border-border/60 p-4">
              <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", ROLE_TONE[p.role])}>{ROLE_LABELS[p.role]}</span>
              <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
                {p.perms.map(x => <li key={x}>• {x}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4 backdrop-blur-sm" onClick={() => setOpen(null)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-3xl bg-card p-6 shadow-glow">
            <h2 className="font-display text-lg font-semibold">{open === "new" ? "Nouveau membre" : `Éditer ${open.firstName}`}</h2>
            <div className="mt-4 space-y-3">
              <input placeholder="Prénom" defaultValue={open !== "new" ? open.firstName : ""} className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary" />
              <input placeholder="Nom" defaultValue={open !== "new" ? open.lastName : ""} className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary" />
              <input placeholder="Email" type="email" defaultValue={open !== "new" ? open.email : ""} className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary" />
              <select defaultValue={open !== "new" ? open.role : "support"} className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary">
                {(Object.keys(ROLE_LABELS) as AdminRole[]).map(r => <option key={r} value={r}>{ROLE_LABELS[r]}</option>)}
              </select>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" defaultChecked={open !== "new" ? open.twoFA : true} /> Exiger la 2FA</label>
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