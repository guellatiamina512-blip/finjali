import { useState } from "react";
import { ArrowLeft, Loader2, Lock } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function PinGate({ onUnlock, onBack }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (!value.trim() || busy) return;
    setBusy(true);
    try {
      const ok = await onUnlock(value.trim());
      if (!ok) {
        setError("Code incorrect");
        setValue("");
      }
    } catch {
      setError("Connexion impossible, réessayez");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background px-6">
      <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-16">
        <div className="text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-border bg-white text-primary">
            <Lock className="h-5 w-5" />
          </span>
          <p className="arabic mt-6 font-display text-[22px] leading-none text-foreground">فنجالي</p>
          <h1 className="mt-3 font-display text-[24px] leading-tight text-foreground">
            Accès administration
          </h1>
          <p className="mt-2 text-[12.5px] text-muted-foreground">
            Entrez votre code pour gérer la carte et les statistiques.
          </p>
        </div>

        <form onSubmit={submit} className="mt-8">
          <Input
            autoFocus
            type="password"
            inputMode="numeric"
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              setError("");
            }}
            placeholder="••••"
            aria-label="Code PIN"
            className="h-12 rounded-xl border-border bg-white text-center text-[18px] tracking-[0.5em]"
          />
          {error ? (
            <p className="mt-2 text-center text-[11.5px] text-destructive">{error}</p>
          ) : null}
          <button
            type="submit"
            disabled={busy}
            className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-[13px] font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Entrer
          </button>
        </form>

        <button
          type="button"
          onClick={onBack}
          className="mx-auto mt-8 flex items-center gap-1.5 text-[11px] text-muted-foreground transition hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Retour à la carte
        </button>
      </div>
    </div>
  );
}