import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ShieldCheck, AlertTriangle, FileCheck, Clock, FileText, Eye } from "lucide-react";
import { USERS, KYC_DOCS, docsByUser, type KYCLevel, type User } from "@/data/mock";
import { Avatar, KYCBadge } from "@/components/admin/Badges";
import { KPICard } from "@/components/admin/KPICard";
import { fromNow, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/kyc")({ component: KYCPage });

const DOC_LABELS: Record<string, string> = {
  "id-card": "Pièce d'identité",
  "selfie": "Selfie de vérification",
  "proof-address": "Justificatif de domicile",
  "income": "Justificatif de revenus",
};

function KYCPage() {
  const [users, setUsers] = useState(USERS);
  const [viewing, setViewing] = useState<User | null>(null);

  const pending = users.filter(u => u.kyc.status === "pending");
  const verified = users.filter(u => u.kyc.status === "verified");

  const setLevel = (id: string, level: KYCLevel) =>
    setUsers(prev => prev.map(u => u.id === id ? { ...u, kycLevel: level, kyc: { ...u.kyc, status: level >= 2 ? "verified" : "pending", verifiedAt: level >= 2 ? new Date().toISOString() : null } } : u));

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-bold tracking-tight">KYC & Vérification</h1>
        <p className="mt-1 text-sm text-muted-foreground">File d'attente, documents justificatifs et gestion des niveaux</p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard icon={Clock} label="En attente" value={pending.length} accent />
        <KPICard icon={FileCheck} label="Vérifiés" value={verified.length} />
        <KPICard icon={AlertTriangle} label="Alertes risque" value={2} />
        <KPICard icon={ShieldCheck} label="Level 3" value={users.filter(u => u.kycLevel === 3).length} />
      </section>

      <section className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
        <h2 className="mb-4 font-display text-lg font-semibold">File d'attente</h2>
        {pending.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">Aucune demande en attente</p>
        ) : (
          <ul className="divide-y divide-border/60">
            {pending.map(u => {
              const docs = docsByUser(u.id);
              return (
                <li key={u.id} className="flex flex-wrap items-center gap-4 py-4">
                  <button onClick={() => setViewing(u)} className="flex flex-1 items-center gap-3 text-left transition hover:opacity-80">
                    <Avatar first={u.firstName} last={u.lastName} size={44} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{u.firstName} {u.lastName}</span>
                        <KYCBadge level={u.kycLevel} />
                        <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold">{docs.length} doc{docs.length > 1 ? "s" : ""}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">{u.phone} · {u.city} · Demande {fromNow(u.joinedAt)}</div>
                    </div>
                  </button>
                  <div className="flex flex-wrap gap-2">
                    <select value={u.kycLevel} onChange={e => setLevel(u.id, +e.target.value as KYCLevel)} className="h-9 rounded-full border border-border bg-background px-3 text-xs font-semibold outline-none focus:border-primary">
                      <option value={0}>L0 Visiteur</option><option value={1}>L1 Basique</option><option value={2}>L2 Vérifié</option><option value={3}>L3 Avancé</option>
                    </select>
                    <button onClick={() => setViewing(u)} className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-2 text-xs font-semibold hover:bg-primary hover:text-primary-foreground transition">
                      <Eye className="h-3 w-3" /> Documents
                    </button>
                    <button className="rounded-full bg-destructive/10 px-3 py-2 text-xs font-semibold text-destructive hover:bg-destructive hover:text-destructive-foreground transition">Rejeter</button>
                    <button onClick={() => setLevel(u.id, 2)} className="rounded-full bg-success/15 px-3 py-2 text-xs font-semibold text-success hover:bg-success hover:text-success-foreground transition">Approuver</button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="rounded-3xl border border-destructive/30 bg-destructive/5 p-6 shadow-card">
        <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-destructive">
          <AlertTriangle className="h-5 w-5" /> Alertes risque
        </h2>
        <ul className="space-y-3">
          <li className="flex items-center justify-between rounded-2xl bg-card p-4">
            <div>
              <div className="font-semibold">Multi-comptes détectés</div>
              <div className="text-xs text-muted-foreground">2 comptes partagent le même device fingerprint</div>
            </div>
            <button className="rounded-full bg-destructive/10 px-4 py-2 text-sm font-semibold text-destructive hover:bg-destructive hover:text-destructive-foreground transition">Examiner</button>
          </li>
        </ul>
      </section>

      {viewing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4 backdrop-blur-sm" onClick={() => setViewing(null)}>
          <div onClick={e => e.stopPropagation()} className="w-full max-w-2xl rounded-3xl bg-card p-6 shadow-glow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar first={viewing.firstName} last={viewing.lastName} size={48} />
                <div>
                  <h2 className="font-display text-xl font-bold">{viewing.firstName} {viewing.lastName}</h2>
                  <Link to="/users/$id" params={{ id: viewing.id }} className="text-xs text-primary hover:underline">Voir profil complet →</Link>
                </div>
              </div>
              <KYCBadge level={viewing.kycLevel} />
            </div>
            <h3 className="mt-6 mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Documents justificatifs</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {docsByUser(viewing.id).map(d => (
                <div key={d.id} className="rounded-2xl border border-border/60 p-4 hover:bg-secondary/30 cursor-pointer">
                  <div className="flex items-start justify-between gap-2">
                    <FileText className="h-8 w-8 text-primary" />
                    <span className={cn("rounded-full px-2 py-0.5 text-xs font-semibold",
                      d.status === "verified" ? "bg-success/15 text-success" :
                      d.status === "pending" ? "bg-warm/20 text-warm-foreground" :
                      "bg-destructive/10 text-destructive")}>{d.status}</span>
                  </div>
                  <div className="mt-3 text-sm font-semibold">{DOC_LABELS[d.type]}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{d.fileName}</div>
                  <div className="mt-1 text-[10px] text-muted-foreground">Uploadé le {formatDate(d.uploadedAt)}</div>
                </div>
              ))}
              {docsByUser(viewing.id).length === 0 && <p className="sm:col-span-2 py-8 text-center text-sm text-muted-foreground">Aucun document</p>}
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button onClick={() => setViewing(null)} className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold">Fermer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}