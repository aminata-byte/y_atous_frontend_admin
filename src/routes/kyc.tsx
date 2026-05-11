import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, AlertTriangle, FileCheck, Clock } from "lucide-react";
import { USERS } from "@/data/mock";
import { Avatar, KYCBadge } from "@/components/admin/Badges";
import { KPICard } from "@/components/admin/KPICard";
import { fromNow } from "@/lib/format";

export const Route = createFileRoute("/kyc")({ component: KYCPage });

function KYCPage() {
  const pending = USERS.filter(u => u.kyc.status === "pending");
  const verified = USERS.filter(u => u.kyc.status === "verified");

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-bold tracking-tight">KYC & Vérification</h1>
        <p className="mt-1 text-sm text-muted-foreground">File d'attente et alertes de risque</p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard icon={Clock} label="En attente" value={pending.length} accent />
        <KPICard icon={FileCheck} label="Vérifiés" value={verified.length} />
        <KPICard icon={AlertTriangle} label="Alertes risque" value={2} />
        <KPICard icon={ShieldCheck} label="Level 3" value={USERS.filter(u => u.kycLevel === 3).length} />
      </section>

      <section className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
        <h2 className="mb-4 font-display text-lg font-semibold">File d'attente</h2>
        {pending.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">Aucune demande en attente</p>
        ) : (
          <ul className="divide-y divide-border/60">
            {pending.map(u => (
              <li key={u.id} className="flex items-center gap-4 py-4">
                <Avatar first={u.firstName} last={u.lastName} size={44} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{u.firstName} {u.lastName}</span>
                    <KYCBadge level={u.kycLevel} />
                  </div>
                  <div className="text-xs text-muted-foreground">{u.phone} · {u.city} · Demande {fromNow(u.joinedAt)}</div>
                </div>
                <div className="flex gap-2">
                  <button className="rounded-full bg-destructive/10 px-4 py-2 text-sm font-semibold text-destructive hover:bg-destructive hover:text-destructive-foreground transition">
                    Rejeter
                  </button>
                  <button className="rounded-full bg-success/15 px-4 py-2 text-sm font-semibold text-success hover:bg-success hover:text-success-foreground transition">
                    Approuver
                  </button>
                </div>
              </li>
            ))}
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
            <button className="rounded-full bg-destructive/10 px-4 py-2 text-sm font-semibold text-destructive hover:bg-destructive hover:text-destructive-foreground transition">
              Examiner
            </button>
          </li>
          <li className="flex items-center justify-between rounded-2xl bg-card p-4">
            <div>
              <div className="font-semibold">Cheikh Ndoye · 3 retards sur 30j</div>
              <div className="text-xs text-muted-foreground">Trust score : 40 — comportement anormal</div>
            </div>
            <button className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition">
              Voir profil
            </button>
          </li>
        </ul>
      </section>
    </div>
  );
}
