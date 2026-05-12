import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Phone, Mail, MapPin, Calendar, ShieldCheck, FileText, AlertTriangle } from "lucide-react";
import {
  userById, CYCLES, ORDERS, PAYMENTS, MEMBERSHIPS, REFUNDS, FRAUDS, KYC_DOCS,
  productBySlug, refundsByUser, fraudsByUser, docsByUser,
} from "@/data/mock";
import {
  Avatar, KYCBadge, TierBadge, TrustScoreBar, OrderStatusBadge, PaymentStatusBadge,
  CycleStatusBadge, MethodBadge,
} from "@/components/admin/Badges";
import { formatFCFA, formatDate, fromNow } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/users/$id")({
  component: UserDetail,
  loader: ({ params }) => {
    const user = userById(params.id);
    if (!user) throw notFound();
    return { user };
  },
});

const TABS = ["Infos", "Cycles", "Commandes", "Paiements", "Remboursements", "Fraudes", "Documents", "Sécurité"] as const;

const REFUND_TONE: Record<string, string> = {
  requested: "bg-warm/20 text-warm-foreground",
  approved: "bg-sky-100 text-sky-700",
  processed: "bg-success/15 text-success",
  rejected: "bg-destructive/10 text-destructive",
};

const FRAUD_TONE: Record<string, string> = {
  low: "bg-secondary text-muted-foreground",
  medium: "bg-warm/20 text-warm-foreground",
  high: "bg-destructive/10 text-destructive",
};

const DOC_LABELS: Record<string, string> = {
  "id-card": "Pièce d'identité",
  "selfie": "Selfie",
  "proof-address": "Justif. domicile",
  "income": "Justif. revenus",
};

function UserDetail() {
  const { user } = Route.useLoaderData();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Infos");

  const memberships = MEMBERSHIPS.filter(m => m.userId === user.id);
  const orders = ORDERS.filter(o => o.userId === user.id);
  const payments = PAYMENTS.filter(p => p.userId === user.id);
  const refunds = refundsByUser(user.id);
  const frauds = fraudsByUser(user.id);
  const docs = docsByUser(user.id);

  return (
    <div className="space-y-6">
      <Link to="/users" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Retour aux utilisateurs
      </Link>

      <header className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="flex items-center gap-4">
            <Avatar first={user.firstName} last={user.lastName} size={72} />
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight">{user.firstName} {user.lastName}</h1>
              <div className="mt-1 text-sm text-muted-foreground">ID {user.id} · Inscrit {fromNow(user.joinedAt)}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                <KYCBadge level={user.kycLevel} />
                <TierBadge tier={user.tier} />
                {frauds.length > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-2.5 py-0.5 text-xs font-semibold text-destructive">
                    <AlertTriangle className="h-3 w-3" /> {frauds.length} alerte{frauds.length > 1 ? "s" : ""}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-card hover:opacity-90">Envoyer un message</button>
            <button className="rounded-full bg-destructive/10 px-5 py-2.5 text-sm font-semibold text-destructive transition hover:bg-destructive hover:text-destructive-foreground">Suspendre</button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="Cycles terminés" value={user.stats.cyclesCompleted} />
          <Stat label="Cycles actifs" value={user.stats.cyclesActive} />
          <Stat label="Paiements à l'heure" value={user.stats.paymentsOnTime} positive />
          <Stat label="Retards" value={user.stats.paymentsLate} negative={user.stats.paymentsLate > 0} />
        </div>
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Trust Score</span>
            <span className="font-semibold tabular-nums">{user.trustScore} / 100</span>
          </div>
          <TrustScoreBar score={user.trustScore} />
        </div>
      </header>

      <nav className="flex flex-wrap gap-1 rounded-2xl border border-border/60 bg-card p-1 shadow-card w-fit">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)} className={cn(
            "rounded-xl px-3 py-2 text-sm font-medium transition",
            tab === t ? "bg-primary text-primary-foreground shadow-card" : "text-muted-foreground hover:text-foreground"
          )}>
            {t}
            {t === "Fraudes" && frauds.length > 0 && <span className="ml-1.5 rounded-full bg-destructive px-1.5 py-0.5 text-[10px] text-destructive-foreground">{frauds.length}</span>}
            {t === "Remboursements" && refunds.length > 0 && <span className="ml-1.5 rounded-full bg-warm/40 px-1.5 py-0.5 text-[10px]">{refunds.length}</span>}
          </button>
        ))}
      </nav>

      {tab === "Infos" && (
        <section className="grid gap-4 lg:grid-cols-2">
          <Card title="Coordonnées">
            <Field icon={Phone} label="Téléphone" value={user.phone} />
            <Field icon={Mail} label="Email" value={user.email} />
            <Field icon={MapPin} label="Ville / Région" value={`${user.city}${user.region ? " · " + user.region : ""}`} />
            <Field icon={Calendar} label="Date de naissance" value={user.birthDate ? formatDate(user.birthDate) : "—"} />
          </Card>
          <Card title="Vérification KYC">
            <Field icon={ShieldCheck} label="Statut" value={user.kyc.status === "verified" ? "Vérifié" : user.kyc.status === "pending" ? "En attente" : "Rejeté"} />
            <Field icon={Calendar} label="Vérifié le" value={user.kyc.verifiedAt ? formatDate(user.kyc.verifiedAt) : "—"} />
            <div className="mt-4 flex gap-2">
              <button className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition">
                Forcer upgrade KYC
              </button>
            </div>
          </Card>
        </section>
      )}

      {tab === "Cycles" && (
        <Card title={`Cycles rejoints (${memberships.length})`}>
          {memberships.length === 0 && <Empty>Aucun cycle pour cet utilisateur</Empty>}
          {memberships.map(m => {
            const c = CYCLES.find(x => x.id === m.cycleId);
            const p = c ? productBySlug(c.productSlug) : null;
            const progress = c ? Math.min(100, (m.installments.length / Math.max(c.groupSize - 1, 1)) * 100) : 0;
            return (
              <div key={m.id} className="rounded-2xl border border-border/60 p-4 mb-2 last:mb-0 transition hover:bg-secondary/30">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{p?.image}</span>
                    <div>
                      <div className="font-semibold">{p?.name}</div>
                      <div className="text-xs text-muted-foreground">Cycle {c?.id} · {m.installments.length} cotisations payées · Dépôt {formatFCFA(m.depositAmount)}</div>
                    </div>
                  </div>
                  {c && <CycleStatusBadge status={c.status} />}
                </div>
                <div className="mt-3 h-2 rounded-full bg-border overflow-hidden">
                  <div className="h-full bg-hero-gradient transition-all" style={{ width: `${progress}%` }} />
                </div>
              </div>
            );
          })}
        </Card>
      )}

      {tab === "Commandes" && (
        <Card title={`Commandes (${orders.length})`}>
          {orders.length === 0 && <Empty>Aucune commande</Empty>}
          {orders.map(o => {
            const p = productBySlug(o.productSlug);
            return (
              <Link key={o.id} to="/orders/$id" params={{ id: o.id }}
                className="flex items-center justify-between gap-3 rounded-2xl border border-border/60 p-4 mb-2 last:mb-0 transition hover:bg-secondary/30">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{p?.image}</span>
                  <div>
                    <div className="font-semibold">{p?.name}</div>
                    <div className="text-xs text-muted-foreground">{o.id} · {formatDate(o.createdAt)}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-display font-bold">{formatFCFA(o.amount)}</span>
                  <OrderStatusBadge status={o.status} />
                </div>
              </Link>
            );
          })}
        </Card>
      )}

      {tab === "Paiements" && (
        <Card title={`Historique paiements (${payments.length})`}>
          <table className="w-full text-sm">
            <thead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr><th className="py-2 text-left">Date</th><th className="py-2 text-left">Type</th><th className="py-2 text-left">Méthode</th><th className="py-2 text-left">Réf.</th><th className="py-2 text-right">Montant</th><th className="py-2 text-right">Statut</th></tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {payments.map(p => (
                <tr key={p.id}>
                  <td className="py-2.5 text-xs text-muted-foreground">{formatDate(p.paidAt)}</td>
                  <td className="py-2.5 capitalize">{p.type}</td>
                  <td className="py-2.5"><MethodBadge method={p.method} /></td>
                  <td className="py-2.5 text-xs font-mono">{p.reference}</td>
                  <td className="py-2.5 text-right font-display font-bold tabular-nums">{formatFCFA(p.amount)}</td>
                  <td className="py-2.5 text-right"><PaymentStatusBadge status={p.status} /></td>
                </tr>
              ))}
              {payments.length === 0 && <tr><td colSpan={6} className="py-8 text-center text-muted-foreground">—</td></tr>}
            </tbody>
          </table>
        </Card>
      )}

      {tab === "Remboursements" && (
        <Card title={`Historique remboursements (${refunds.length})`}>
          {refunds.length === 0 && <Empty>Aucun remboursement</Empty>}
          <table className="w-full text-sm">
            <thead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr><th className="py-2 text-left">Demandé le</th><th className="py-2 text-left">Raison</th><th className="py-2 text-left">Méthode</th><th className="py-2 text-right">Montant</th><th className="py-2 text-right">Statut</th></tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {refunds.map(r => (
                <tr key={r.id}>
                  <td className="py-2.5 text-xs text-muted-foreground">{formatDate(r.requestedAt)}</td>
                  <td className="py-2.5">{r.reason}</td>
                  <td className="py-2.5"><MethodBadge method={r.method} /></td>
                  <td className="py-2.5 text-right font-display font-bold tabular-nums">{formatFCFA(r.amount)}</td>
                  <td className="py-2.5 text-right">
                    <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", REFUND_TONE[r.status])}>{r.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {tab === "Fraudes" && (
        <Card title={`Suivi fraudes (${frauds.length})`}>
          {frauds.length === 0 && <Empty>Aucune alerte de fraude — comportement normal</Empty>}
          <ul className="space-y-3">
            {frauds.map(f => (
              <li key={f.id} className="rounded-2xl border border-border/60 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider", FRAUD_TONE[f.severity])}>
                        <AlertTriangle className="h-3 w-3" /> {f.severity}
                      </span>
                      <span className="text-xs font-semibold text-muted-foreground">{f.type}</span>
                      <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold uppercase">{f.status}</span>
                    </div>
                    <p className="mt-2 text-sm font-medium">{f.description}</p>
                    <ul className="mt-2 list-disc pl-5 text-xs text-muted-foreground">
                      {f.evidence.map((e, i) => <li key={i}>{e}</li>)}
                    </ul>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">{fromNow(f.detectedAt)}</span>
                </div>
                <div className="mt-3 flex gap-2">
                  <button className="rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold hover:bg-primary hover:text-primary-foreground">Investiguer</button>
                  <button className="rounded-full bg-success/15 px-3 py-1.5 text-xs font-semibold text-success hover:bg-success hover:text-success-foreground">Rejeter alerte</button>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {tab === "Documents" && (
        <Card title={`Documents justificatifs (${docs.length})`}>
          {docs.length === 0 && <Empty>Aucun document uploadé</Empty>}
          <div className="grid gap-3 sm:grid-cols-2">
            {docs.map(d => (
              <div key={d.id} className="rounded-2xl border border-border/60 p-4 hover:bg-secondary/30 cursor-pointer">
                <div className="flex items-start justify-between gap-2">
                  <FileText className="h-8 w-8 text-primary" />
                  <span className={cn("rounded-full px-2 py-0.5 text-xs font-semibold",
                    d.status === "verified" ? "bg-success/15 text-success" :
                    d.status === "pending" ? "bg-warm/20 text-warm-foreground" : "bg-destructive/10 text-destructive")}>{d.status}</span>
                </div>
                <div className="mt-3 text-sm font-semibold">{DOC_LABELS[d.type]}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">{d.fileName}</div>
                <div className="mt-1 text-[10px] text-muted-foreground">Uploadé le {formatDate(d.uploadedAt)}</div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === "Sécurité" && (
        <Card title="Sécurité & sessions">
          <p className="text-sm text-muted-foreground">2FA : <strong className="text-foreground">activée par OTP</strong> · Dernière connexion : {fromNow(user.joinedAt)}</p>
          <div className="mt-4 flex gap-2">
            <button className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition">Réinitialiser session</button>
            <button className="rounded-full bg-destructive/10 px-4 py-2 text-sm font-semibold text-destructive hover:bg-destructive hover:text-destructive-foreground transition">Suspendre compte</button>
          </div>
        </Card>
      )}
    </div>
  );
}

function Stat({ label, value, positive, negative }: { label: string; value: number; positive?: boolean; negative?: boolean }) {
  return (
    <div className="rounded-2xl bg-secondary/50 p-4">
      <div className={cn("font-display text-2xl font-bold tabular-nums", positive && "text-success", negative && "text-destructive")}>{value}</div>
      <div className="mt-1 text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
      <h2 className="mb-4 font-display text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Field({ icon: Icon, label, value }: { icon: typeof Phone; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 py-2">
      <Icon className="mt-0.5 h-4 w-4 text-muted-foreground" />
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="text-sm font-medium">{value}</div>
      </div>
    </div>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return <div className="py-8 text-center text-sm text-muted-foreground">{children}</div>;
}