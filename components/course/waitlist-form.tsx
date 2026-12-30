"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Lista d'attesa di «Effetto Lavatrice». `source` distingue il modulo in alto da quello in fondo. */
export function WaitlistForm({ source }: { source: string }) {
  const id = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [emailSent, setEmailSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          guide: "effetto-lavatrice",
          source,
          marketingConsent: consent,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error ?? "Qualcosa è andato storto. Riprova.");
        return;
      }
      setEmailSent(data.emailSent === true);
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Errore di rete. Controlla la connessione e riprova.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-green-200 bg-green-50 p-6 text-left">
        <p className="text-lg font-bold text-gray-900">Ci sei.</p>
        <p className="mt-2 leading-relaxed text-gray-600">
          {emailSent
            ? "Ti ho mandato la prima lezione per email. Se fra cinque minuti non la vedi, guarda nella posta indesiderata."
            : "L'email in questo momento non parte, ma la lezione è già qui."}
        </p>
        <Button asChild className="mt-4">
          <Link href="/effetto-lavatrice/lesson-1">
            Guardala subito
            <ArrowRight size={16} />
          </Link>
        </Button>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder-gray-500 outline-none transition focus:border-primary-800 focus:ring-2 focus:ring-primary-800/20";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 text-left">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor={`${id}-name`}>Nome (facoltativo)</label>
        <input
          id={`${id}-name`}
          type="text"
          autoComplete="given-name"
          maxLength={80}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nome (facoltativo)"
          className={inputClass}
        />
        <label className="sr-only" htmlFor={`${id}-email`}>Email</label>
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="La tua email"
          className={inputClass}
        />
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={status === "loading"}
        className="h-12 w-full bg-accent-500 text-base font-bold text-gray-900 hover:bg-accent-400"
      >
        {status === "loading" ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Un attimo...
          </>
        ) : (
          <>
            Mandami la prima lezione
            <ArrowRight size={16} />
          </>
        )}
      </Button>

      {status === "error" && <p role="alert" className="text-sm text-red-700">{errorMsg}</p>}

      {/* Consenso separato e facoltativo, mai già spuntato: la lezione arriva comunque. */}
      <label className="flex cursor-pointer items-start gap-2.5 text-sm leading-relaxed text-gray-600">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 flex-shrink-0 cursor-pointer rounded border-gray-300"
        />
        <span>Mandami anche i nuovi articoli e le spremute dei libri. (Facoltativo)</span>
      </label>
      <p className="text-xs leading-relaxed text-gray-500">
        Uso la tua email per mandarti la lezione e avvisarti quando apre il corso. Ti cancelli con
        un clic. <Link href="/privacy" className="underline underline-offset-2 hover:text-primary-800">Leggi la privacy</Link>.
      </p>
    </form>
  );
}
