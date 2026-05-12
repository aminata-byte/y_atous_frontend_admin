import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, Mail, ShieldCheck, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/login")({ component: LoginPage });

function LoginPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"creds" | "otp">("creds");
  const [email, setEmail] = useState("admin@yatous.sn");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);

  const submitCreds = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setStep("otp"); setLoading(false); }, 600);
  };

  const submitOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => navigate({ to: "/" }), 500);
  };

  const updateOtp = (i: number, v: string) => {
    const val = v.replace(/\D/g, "").slice(-1);
    const next = [...otp]; next[i] = val; setOtp(next);
    if (val && i < 5) {
      const el = document.getElementById(`otp-${i + 1}`); el?.focus();
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-hero-gradient text-primary-foreground font-display text-2xl font-bold shadow-glow">Y</span>
          <h1 className="mt-4 font-display text-2xl font-bold tracking-tight">Y'atous Admin</h1>
          <p className="text-sm text-muted-foreground">Espace administration sécurisé</p>
        </div>

        <div className="rounded-3xl border border-border/60 bg-card p-8 shadow-card">
          {step === "creds" ? (
            <form onSubmit={submitCreds} className="space-y-5">
              <h2 className="font-display text-lg font-semibold">Connexion</h2>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                    className="h-11 w-full rounded-2xl border border-border bg-background pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Mot de passe</label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                    className="h-11 w-full rounded-2xl border border-border bg-background pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </div>
              </div>
              <button type="submit" disabled={loading}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-card transition hover:opacity-90 disabled:opacity-60">
                {loading ? "Connexion…" : <>Continuer <ArrowRight className="h-4 w-4" /></>}
              </button>
              <p className="text-center text-xs text-muted-foreground">Un code OTP sera envoyé pour la double authentification.</p>
            </form>
          ) : (
            <form onSubmit={submitOtp} className="space-y-5">
              <div className="flex items-center gap-2 text-success">
                <ShieldCheck className="h-5 w-5" />
                <h2 className="font-display text-lg font-semibold">Vérification 2FA</h2>
              </div>
              <p className="text-sm text-muted-foreground">Code à 6 chiffres envoyé à <strong>{email}</strong> et au numéro associé.</p>
              <div className="flex justify-between gap-2">
                {otp.map((d, i) => (
                  <input key={i} id={`otp-${i}`} value={d} onChange={(e) => updateOtp(i, e.target.value)} maxLength={1} inputMode="numeric"
                    className="h-12 w-11 rounded-xl border border-border bg-background text-center font-display text-xl font-bold tabular-nums outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                ))}
              </div>
              <button type="submit" disabled={loading}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-card transition hover:opacity-90 disabled:opacity-60">
                {loading ? "Vérification…" : "Valider et accéder"}
              </button>
              <button type="button" onClick={() => setStep("creds")} className="block w-full text-center text-xs text-muted-foreground hover:text-foreground">
                ← Retour
              </button>
            </form>
          )}
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">© 2026 Y'atous · Plateforme tontine</p>
      </div>
    </div>
  );
}