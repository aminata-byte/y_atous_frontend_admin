import { Link, Outlet, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard, Users, RefreshCcw, ShoppingBag, Wallet, Package,
  ShieldCheck, BarChart3, MessageSquare, Settings, Search, Bell,
  LifeBuoy, UsersRound, LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", icon: LayoutDashboard, label: "Tableau de bord" },
  { to: "/users", icon: Users, label: "Utilisateurs" },
  { to: "/cycles", icon: RefreshCcw, label: "Cycles" },
  { to: "/orders", icon: ShoppingBag, label: "Commandes" },
  { to: "/sav", icon: LifeBuoy, label: "SAV" },
  { to: "/payments", icon: Wallet, label: "Paiements" },
  { to: "/products", icon: Package, label: "Catalogue" },
  { to: "/kyc", icon: ShieldCheck, label: "KYC" },
  { to: "/analytics", icon: BarChart3, label: "Analytics" },
  { to: "/messages", icon: MessageSquare, label: "Messages" },
  { to: "/team", icon: UsersRound, label: "Équipe" },
  { to: "/settings", icon: Settings, label: "Paramètres" },
] as const;

export function AdminShell() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const handleLogout = () => navigate({ to: "/login" });

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 border-r border-border/60 bg-card md:flex md:flex-col">
        <div className="flex h-16 items-center gap-2 border-b border-border/60 px-6">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-hero-gradient text-primary-foreground font-display font-bold">
            Y
          </span>
          <div>
            <div className="font-display text-lg font-bold leading-none text-primary">Y'atous</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Admin</div>
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {NAV.map((item) => {
            const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-border/60 p-4 space-y-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-hero-gradient text-xs font-bold text-primary-foreground">
              AD
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold">Admin Y'atous</div>
              <div className="truncate text-xs text-muted-foreground">super-admin</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-2xl px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="h-4 w-4" /> Déconnexion
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b border-border/60 bg-card/80 px-6 backdrop-blur">
          <div className="relative max-w-md flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Rechercher utilisateur, cycle, commande…"
              className="h-10 w-full rounded-full border border-border bg-background pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <button className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:text-foreground">
            <Bell className="h-4 w-4" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive" />
          </button>
        </header>
        <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
