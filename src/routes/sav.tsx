import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { LifeBuoy, AlertCircle, Clock } from "lucide-react";
import { SAV_TICKETS, userById, orderById, productBySlug, type TicketStatus, type SAVTicket } from "@/data/mock";
import { Avatar } from "@/components/admin/Badges";
import { fromNow } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/sav")({ component: SAVPage });

const COLUMNS: { key: TicketStatus; label: string; tone: string }[] = [
  { key: "new", label: "Nouveaux", tone: "bg-sky-100 text-sky-700" },
  { key: "in-progress", label: "En cours", tone: "bg-warm/20 text-warm-foreground" },
  { key: "waiting-customer", label: "Attente client", tone: "bg-primary/10 text-primary" },
  { key: "resolved", label: "Résolus", tone: "bg-success/15 text-success" },
  { key: "closed", label: "Fermés", tone: "bg-secondary text-muted-foreground" },
];

const PRIO: Record<SAVTicket["priority"], string> = {
  low: "bg-secondary text-muted-foreground",
  normal: "bg-sky-100 text-sky-700",
  high: "bg-warm/20 text-warm-foreground",
  urgent: "bg-destructive/10 text-destructive",
};

function SAVPage() {
  const [tickets, setTickets] = useState(SAV_TICKETS);
  const [drag, setDrag] = useState<string | null>(null);

  const move = (id: string, status: TicketStatus) =>
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status, updatedAt: new Date().toISOString() } : t));

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight flex items-center gap-3">
            <LifeBuoy className="h-7 w-7 text-primary" /> SAV — Service Après-Vente
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{tickets.length} tickets · vue Kanban (glisser-déposer)</p>
        </div>
        <button className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-card hover:opacity-90">
          + Nouveau ticket
        </button>
      </header>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {COLUMNS.map(col => {
          const items = tickets.filter(t => t.status === col.key);
          return (
            <div
              key={col.key}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => { if (drag) { move(drag, col.key); setDrag(null); } }}
              className="flex flex-col rounded-3xl border border-border/60 bg-secondary/30 p-3 min-h-96"
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold", col.tone)}>
                  {col.label}
                </span>
                <span className="text-xs font-semibold tabular-nums text-muted-foreground">{items.length}</span>
              </div>
              <div className="space-y-2">
                {items.map(t => {
                  const u = userById(t.userId);
                  const o = orderById(t.orderId);
                  const p = o ? productBySlug(o.productSlug) : null;
                  return (
                    <article
                      key={t.id}
                      draggable
                      onDragStart={() => setDrag(t.id)}
                      onDragEnd={() => setDrag(null)}
                      className="group cursor-grab rounded-2xl border border-border/60 bg-card p-3 shadow-card transition hover:-translate-y-0.5 active:cursor-grabbing"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider", PRIO[t.priority])}>
                          {t.priority}
                        </span>
                        <span className="text-[10px] text-muted-foreground">{t.id}</span>
                      </div>
                      <h3 className="mt-2 line-clamp-2 text-sm font-semibold leading-snug">{t.subject}</h3>
                      {p && <div className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground"><span>{p.image}</span>{p.name}</div>}
                      <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-2">
                        {u && (
                          <Link to="/users/$id" params={{ id: u.id }} className="flex items-center gap-1.5 text-xs hover:text-primary">
                            <Avatar first={u.firstName} last={u.lastName} size={20} />
                            <span className="font-medium">{u.firstName}</span>
                          </Link>
                        )}
                        <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                          <Clock className="h-3 w-3" /> {fromNow(t.updatedAt)}
                        </span>
                      </div>
                    </article>
                  );
                })}
                {items.length === 0 && (
                  <div className="flex items-center justify-center rounded-2xl border-2 border-dashed border-border/40 py-8 text-xs text-muted-foreground">
                    <AlertCircle className="mr-1.5 h-3 w-3" /> Aucun ticket
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}