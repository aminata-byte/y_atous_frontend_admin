import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { USERS } from "@/data/mock";
import { Avatar, KYCBadge, TierBadge, TrustScoreBar } from "@/components/admin/Badges";
import { fromNow } from "@/lib/format";

// Marketplace = utilisateurs réellement inscrits (au moins KYC L1)
const INITIAL_USERS = USERS.filter(u => u.kycLevel >= 1);

export const Route = createFileRoute("/users")({ component: UsersPage });

function UsersPage() {
  const [q, setQ] = useState("");
  const [kyc, setKyc] = useState<string>("all");
  const [users, setUsers] = useState(INITIAL_USERS);
  const [open, setOpen] = useState(false);

  const rows = useMemo(() => users.filter(u => {
    if (kyc !== "all" && String(u.kycLevel) !== kyc) return false;
    if (!q) return true;
    const s = q.toLowerCase();
    return (u.firstName + " " + u.lastName + " " + u.phone + " " + u.city).toLowerCase().includes(s);
  }), [q, kyc, users]);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Utilisateurs</h1>
          <p className="mt-1 text-sm text-muted-foreground">{users.length} membres marketplace inscrits</p>
        </div>
        <button onClick={() => setOpen(true)} className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-card hover:opacity-90">
          + Nouvel utilisateur
        </button>
      </header>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher par nom, téléphone, ville…"
            className="h-10 w-full rounded-full border border-border bg-card pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
        </div>
        <select value={kyc} onChange={e => setKyc(e.target.value)}
          className="h-10 rounded-full border border-border bg-card px-4 text-sm outline-none focus:border-primary">
          <option value="all">Tous les niveaux KYC</option>
          <option value="1">Level 1 — Basique</option>
          <option value="2">Level 2 — Vérifié</option>
          <option value="3">Level 3 — Avancé</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/50 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Utilisateur</th>
                <th className="px-4 py-3 text-left">KYC</th>
                <th className="px-4 py-3 text-left">Tier</th>
                <th className="px-4 py-3 text-left">Trust Score</th>
                <th className="px-4 py-3 text-left">Cycles</th>
                <th className="px-4 py-3 text-left">Inscrit</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {rows.map(u => (
                <tr key={u.id} className="transition hover:bg-secondary/30">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar first={u.firstName} last={u.lastName} />
                      <div className="min-w-0">
                        <div className="font-semibold">{u.firstName} {u.lastName}</div>
                        <div className="text-xs text-muted-foreground">{u.phone} · {u.city}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><KYCBadge level={u.kycLevel} /></td>
                  <td className="px-4 py-3"><TierBadge tier={u.tier} /></td>
                  <td className="px-4 py-3"><TrustScoreBar score={u.trustScore} /></td>
                  <td className="px-4 py-3 tabular-nums">
                    <span className="text-success font-semibold">{u.stats.cyclesActive}</span>
                    <span className="text-muted-foreground"> / {u.stats.cyclesCompleted} terminés</span>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{fromNow(u.joinedAt)}</td>
                  <td className="px-4 py-3 text-right">
                    <Link to="/users/$id" params={{ id: u.id }} className="rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold transition hover:bg-primary hover:text-primary-foreground">
                      Voir →
                    </Link>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={7} className="px-4 py-12 text-center text-sm text-muted-foreground">Aucun utilisateur trouvé</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {open && (
        <NewUserModal
          onClose={() => setOpen(false)}
          onCreate={(u) => { setUsers(prev => [u, ...prev]); setOpen(false); }}
        />
      )}
    </div>
  );
}

function NewUserModal({ onClose, onCreate }: { onClose: () => void; onCreate: (u: typeof INITIAL_USERS[number]) => void }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Dakar");
  const [kycLevel, setKycLevel] = useState<1 | 2 | 3>(1);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !phone) return;
    const id = "U" + Math.random().toString(36).slice(2, 8).toUpperCase();
    onCreate({
      id, firstName, lastName, phone, email, city, region: "",
      birthDate: "", joinedAt: new Date().toISOString(),
      kycLevel, tier: "Bronze", trustScore: 50,
      kyc: { status: "pending", verifiedAt: null },
      stats: { cyclesCompleted: 0, cyclesActive: 0, paymentsOnTime: 0, paymentsLate: 0 },
    } as typeof INITIAL_USERS[number]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4" onClick={onClose}>
      <form onSubmit={submit} onClick={e => e.stopPropagation()}
        className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold">Nouvel utilisateur</h2>
          <button type="button" onClick={onClose} className="rounded-full p-1 hover:bg-secondary"><X className="h-4 w-4" /></button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Prénom" value={firstName} onChange={setFirstName} required />
          <Field label="Nom" value={lastName} onChange={setLastName} required />
          <Field label="Téléphone" value={phone} onChange={setPhone} required />
          <Field label="Email" value={email} onChange={setEmail} type="email" />
          <Field label="Ville" value={city} onChange={setCity} />
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Niveau KYC</span>
            <select value={kycLevel} onChange={e => setKycLevel(Number(e.target.value) as 1 | 2 | 3)}
              className="h-10 rounded-xl border border-border bg-background px-3 outline-none focus:border-primary">
              <option value={1}>Level 1 — Basique</option>
              <option value={2}>Level 2 — Vérifié</option>
              <option value={3}>Level 3 — Avancé</option>
            </select>
          </label>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold hover:bg-secondary/70">Annuler</button>
          <button type="submit" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90">Créer</button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", required }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean }) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}{required && " *"}</span>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} required={required}
        className="h-10 rounded-xl border border-border bg-background px-3 outline-none focus:border-primary" />
    </label>
  );
}
