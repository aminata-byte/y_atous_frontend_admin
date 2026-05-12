import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { USERS } from "@/data/mock";
import { Avatar, KYCBadge, TierBadge, TrustScoreBar } from "@/components/admin/Badges";
import { fromNow } from "@/lib/format";

// Marketplace = utilisateurs réellement inscrits (au moins KYC L1)
const MARKETPLACE_USERS = USERS.filter(u => u.kycLevel >= 1);

export const Route = createFileRoute("/users")({ component: UsersPage });

function UsersPage() {
  const [q, setQ] = useState("");
  const [kyc, setKyc] = useState<string>("all");

  const rows = useMemo(() => MARKETPLACE_USERS.filter(u => {
    if (kyc !== "all" && String(u.kycLevel) !== kyc) return false;
    if (!q) return true;
    const s = q.toLowerCase();
    return (u.firstName + " " + u.lastName + " " + u.phone + " " + u.city).toLowerCase().includes(s);
  }), [q, kyc]);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Utilisateurs</h1>
          <p className="mt-1 text-sm text-muted-foreground">{MARKETPLACE_USERS.length} membres marketplace inscrits</p>
        </div>
        <button className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-card hover:opacity-90">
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
    </div>
  );
}
