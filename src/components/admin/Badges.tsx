import { cn } from "@/lib/utils";
import type {
  OrderStatus, PaymentStatus, CycleStatus, KYCLevel, MemberTier, PaymentMethod,
} from "@/data/mock";

const base = "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold";

const ORDER: Record<OrderStatus, { cls: string; label: string }> = {
  pending:    { cls: "bg-secondary text-muted-foreground", label: "En attente" },
  paid:       { cls: "bg-sky-100 text-sky-700", label: "Payée" },
  processing: { cls: "bg-warm/20 text-warm-foreground", label: "Préparation" },
  shipped:    { cls: "bg-primary/10 text-primary", label: "Expédiée" },
  delivered:  { cls: "bg-success/15 text-success", label: "Livrée" },
  cancelled:  { cls: "bg-destructive/10 text-destructive", label: "Annulée" },
};
export const OrderStatusBadge = ({ status }: { status: OrderStatus }) => (
  <span className={cn(base, ORDER[status].cls)}>{ORDER[status].label}</span>
);

const PAYMENT: Record<PaymentStatus, { cls: string; label: string }> = {
  completed: { cls: "bg-success/15 text-success", label: "Reçu" },
  pending:   { cls: "bg-warm/20 text-warm-foreground", label: "En attente" },
  failed:    { cls: "bg-destructive/10 text-destructive", label: "Échec" },
};
export const PaymentStatusBadge = ({ status }: { status: PaymentStatus }) => (
  <span className={cn(base, PAYMENT[status].cls)}>{PAYMENT[status].label}</span>
);

const CYCLE: Record<CycleStatus, { cls: string; label: string }> = {
  open:      { cls: "bg-primary/10 text-primary", label: "Ouvert" },
  active:    { cls: "bg-success/15 text-success", label: "Actif" },
  completed: { cls: "bg-secondary text-muted-foreground", label: "Terminé" },
  cancelled: { cls: "bg-destructive/10 text-destructive", label: "Annulé" },
};
export const CycleStatusBadge = ({ status }: { status: CycleStatus }) => (
  <span className={cn(base, CYCLE[status].cls)}>{CYCLE[status].label}</span>
);

const KYC: Record<KYCLevel, { cls: string; label: string }> = {
  0: { cls: "bg-border text-muted-foreground", label: "Visiteur" },
  1: { cls: "bg-sky-100 text-sky-700", label: "Basique" },
  2: { cls: "bg-success/15 text-success", label: "Vérifié" },
  3: { cls: "bg-hero-gradient text-primary-foreground", label: "Avancé" },
};
export const KYCBadge = ({ level }: { level: KYCLevel }) => (
  <span className={cn(base, KYC[level].cls)}>L{level} · {KYC[level].label}</span>
);

const TIER: Record<MemberTier, string> = {
  Bronze: "bg-gradient-to-r from-amber-600 to-amber-400 text-white",
  Silver: "bg-gradient-to-r from-slate-500 to-slate-300 text-white",
  Gold:   "bg-gradient-to-r from-yellow-500 to-yellow-300 text-amber-950",
};
const TIER_ICON: Record<MemberTier, string> = { Bronze: "🥉", Silver: "🥈", Gold: "🥇" };
export const TierBadge = ({ tier }: { tier: MemberTier }) => (
  <span className={cn(base, TIER[tier])}>{TIER_ICON[tier]} {tier}</span>
);

const METHOD: Record<PaymentMethod, { cls: string; label: string }> = {
  "wave":         { cls: "bg-blue-500/15 text-blue-600", label: "Wave" },
  "orange-money": { cls: "bg-orange-500/15 text-orange-600", label: "Orange Money" },
  "free-money":   { cls: "bg-red-500/15 text-red-600", label: "Free Money" },
};
export const MethodBadge = ({ method }: { method: PaymentMethod }) => (
  <span className={cn(base, METHOD[method].cls)}>{METHOD[method].label}</span>
);

export function TrustScoreBar({ score }: { score: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-2 w-24 rounded-full bg-border overflow-hidden">
        <div className="h-full rounded-full bg-hero-gradient transition-all" style={{ width: `${score}%` }} />
      </div>
      <span className="text-xs font-semibold tabular-nums">{score}</span>
    </div>
  );
}

export function Avatar({ first, last, size = 36 }: { first: string; last: string; size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-hero-gradient text-primary-foreground font-display font-semibold"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {(first[0] ?? "") + (last[0] ?? "")}
    </span>
  );
}
