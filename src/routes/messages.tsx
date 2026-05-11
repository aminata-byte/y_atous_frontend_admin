import { createFileRoute } from "@tanstack/react-router";
import { Send, MessageSquare } from "lucide-react";

export const Route = createFileRoute("/messages")({ component: MessagesPage });

const TRIGGERS = [
  { event: "Cycle à 80% de remplissage", delay: "Immédiat", action: "Push marketing" },
  { event: "Cotisation non reçue", delay: "+3 jours", action: "Rappel SMS" },
  { event: "Cotisation non reçue", delay: "+7 jours", action: "2ème rappel + alerte admin" },
  { event: "Cycle complété", delay: "Immédiat", action: "Message félicitations" },
  { event: "KYC Level 3 soumis", delay: "Immédiat", action: "Alerte admin" },
  { event: "Nouveau compte", delay: "Immédiat", action: "Message de bienvenue" },
];

function MessagesPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-bold tracking-tight">Messages</h1>
        <p className="mt-1 text-sm text-muted-foreground">Centre de communications et triggers automatiques</p>
      </header>

      <section className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
        <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold">
          <MessageSquare className="h-5 w-5 text-primary" /> Composer un message
        </h2>
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <select className="h-11 rounded-2xl border border-border bg-background px-4 text-sm outline-none focus:border-primary">
              <option>Tous les membres</option>
              <option>Membres Silver+</option>
              <option>Membres d'un cycle…</option>
              <option>Utilisateur spécifique…</option>
            </select>
            <select className="h-11 rounded-2xl border border-border bg-background px-4 text-sm outline-none focus:border-primary">
              <option>Canal : SMS</option>
              <option>Canal : WhatsApp</option>
            </select>
          </div>
          <textarea rows={4} placeholder="Votre message…"
            className="w-full rounded-2xl border border-border bg-background p-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
          <div className="flex justify-end">
            <button className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-card hover:opacity-90">
              <Send className="h-4 w-4" /> Envoyer
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-border/60 bg-card p-6 shadow-card">
        <h2 className="mb-4 font-display text-lg font-semibold">Triggers automatiques</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="py-2 text-left">Événement</th>
                <th className="py-2 text-left">Délai</th>
                <th className="py-2 text-left">Action</th>
                <th className="py-2 text-right">Actif</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {TRIGGERS.map((t, i) => (
                <tr key={i} className="hover:bg-secondary/30">
                  <td className="py-3 font-medium">{t.event}</td>
                  <td className="py-3 text-muted-foreground">{t.delay}</td>
                  <td className="py-3">{t.action}</td>
                  <td className="py-3 text-right">
                    <label className="inline-flex h-6 w-11 cursor-pointer items-center rounded-full bg-primary px-0.5 transition">
                      <input type="checkbox" defaultChecked className="peer sr-only" />
                      <span className="h-5 w-5 rounded-full bg-white shadow-sm transition translate-x-5" />
                    </label>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
