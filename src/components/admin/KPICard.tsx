import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  label: string;
  value: string | number;
  delta?: { value: number; positive?: boolean } | null;
  accent?: boolean;
}

export function KPICard({ icon: Icon, label, value, delta, accent }: Props) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-border/60 p-6 shadow-card transition hover:-translate-y-0.5",
        accent ? "bg-hero-gradient text-primary-foreground" : "bg-card",
      )}
    >
      <div className="flex items-start justify-between">
        <Icon className={cn("h-5 w-5", accent ? "opacity-90" : "text-primary")} />
        {delta && (
          <span
            className={cn(
              "text-xs font-semibold tabular-nums",
              accent
                ? "opacity-90"
                : delta.positive
                ? "text-success"
                : "text-destructive",
            )}
          >
            {delta.positive ? "+" : ""}
            {delta.value}%
          </span>
        )}
      </div>
      <div className={cn("mt-3 font-display text-3xl font-bold tracking-tight", accent && "text-primary-foreground")}>
        {value}
      </div>
      <div className={cn("mt-1 text-sm", accent ? "opacity-80" : "text-muted-foreground")}>{label}</div>
    </div>
  );
}
