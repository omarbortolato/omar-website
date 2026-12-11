export interface Guide {
  slug: string;
  title: string;
  description: string;
  type: "free" | "premium";
  image?: string;
  ctaText: string;
  available: boolean;
}

export const guides: Guide[] = [
  {
    slug: "la-richiesta-di-crescita",
    title: "La Richiesta di Crescita",
    description:
      "Come costruire valore reale in azienda e farlo riconoscere. Il metodo in sei passi, cinque prompt pronti all'uso, la presentazione slide per slide e cosa fare se la risposta è no.",
    type: "free",
    ctaText: "Scarica gratis",
    available: true,
  },
  {
    slug: "governare-swarm-agenti",
    title: "Governare uno swarm di agenti",
    description:
      "Le decisioni architetturali che contano prima del codice. 41 pagine su rank, DAG di delega, control-plane, gating e controllo della spesa, con le fonti e i trade-off dichiarati.",
    type: "free",
    ctaText: "Scarica gratis",
    available: true,
  },
  {
    slug: "come-ho-costruito-questo-sito",
    title: "Come ho costruito questo sito con Claude Code",
    description:
      "Da zero a sito professionale in 2 settimane, senza scrivere una riga di codice. Stack gratuito, processo documentato passo passo.",
    type: "free",
    ctaText: "Scarica gratis",
    available: true,
  },
  {
    slug: "claude-fable-5",
    title: "Claude Fable 5: la guida pratica",
    description:
      "Cosa è il primo modello Mythos-class, come si confronta con Haiku/Sonnet/Opus, quando usarlo e come sfruttarlo al massimo. Aggiornata giugno 2026.",
    type: "free",
    ctaText: "Leggi la guida",
    available: true,
  },
];

/* ─── Promozione della guida in fondo agli articoli ──────────────────────────
   Mappa slug dell'articolo → blocco da mostrare a fine lettura. Sta qui e non
   su Notion perché il testo del richiamo dipende dalla guida, non dall'articolo:
   se cambia la guida si aggiorna un posto solo.                              */

export interface GuidePromo {
  slug: string;
  heading: string;
  body: string;
  cta: string;
  micro: string;
  /** Link esterno al posto della guida (es. un prodotto): se c'è, il bottone porta lì. */
  href?: string;
  /** Etichetta del riquadro; senza, «Guida gratuita». */
  label?: string;
}

const SWARM_PROMO: GuidePromo = {
  slug: "governare-swarm-agenti",
  heading: "Governare uno swarm di agenti",
  body:
    "Se questo articolo ti ha lasciato la domanda «e adesso come li tengo insieme», la risposta lunga è in una guida di 41 pagine: i livelli di delega e perché rendono i cicli impossibili invece che da controllare, il punto unico da cui si entra, cosa si deduce e cosa si blocca all'ingresso, e un capitolo intero su cosa si paga scegliendo così.",
  cta: "Scarica la guida gratuita",
  micro: "PDF, 41 pagine, con fonti e date di consultazione. Basta l'email, niente spam.",
};

const CRESCITA_PROMO: GuidePromo = {
  slug: "la-richiesta-di-crescita",
  heading: "La Richiesta di Crescita",
  body:
    "Se questo articolo ti ha lasciato la domanda «ok, ma concretamente da dove comincio», la risposta lunga è in una guida di 20 pagine: i sei passi in sequenza, i cinque prompt che ho usato davvero con i campi da compilare, la presentazione slide per slide, la checklist pre-meeting e i sette errori che affondano una richiesta.",
  cta: "Scarica la guida gratuita",
  micro: "PDF, 20 pagine, con i prompt pronti all'uso. Basta l'email, niente spam.",
};

const FABRIKA_PROMO: GuidePromo = {
  slug: "",
  label: "Prova AI Fabrika",
  heading: "Il tuo software è sicuro e in regola?",
  body:
    "Collega il repository Git o carica uno zip: in pochi minuti il Report Lite, gratis, ti dà l'esito da A a E, il voto dei sei pilastri e quanti problemi ci sono. Se ti serve il dettaglio, il Report Plus con il codice OMARWEBSITE20 ha un ulteriore 20% di sconto, oltre al prezzo di lancio.",
  cta: "Prova il Plus con il 20% di sconto",
  micro: "Codice OMARWEBSITE20, già applicato dal link. Il Report Lite è gratis, senza carta: app.ai-fabrika.com",
  href: "https://app.ai-fabrika.com/plus/new?coupon=OMARWEBSITE20",
};

const ESCAPPA_PROMO: GuidePromo = {
  slug: "",
  label: "Prova Escappa!",
  heading: "Un regalo di Natale che si costruisce insieme",
  body:
    "Scegli l'avventura, racconta chi gioca con nomi, foto e frasi, guarda gratis le prime carte. Poi scarichi i PDF, li ritagliate insieme e giocate intorno al tavolo. Se non fai in tempo a stampare, c'è la gift card.",
  cta: "Crea il tuo gioco su escappa.it",
  micro: "Prezzo di lancio: 7,50 € a gioco invece di 14,99 €. Per la copisteria ordina entro il 18 dicembre, per stampare a casa entro il 23.",
  href: "https://www.escappa.it/natale/?utm_source=omarbortolato.it&utm_medium=blog&utm_campaign=natale2026",
};

const PROMO_BY_POST: Record<string, GuidePromo> = {
  "lai-puo-darti-un-aumento-di-stipendio": CRESCITA_PROMO,
  "da-utente-ad-architetto-costruire-la-piattaforma-prima-delle-idee": SWARM_PROMO,
  "come-ho-costruito-un-sistema-quasi-automatico-per-trasformare-unidea-in-un-articolo": SWARM_PROMO,
  "stiamo-costruendo-cose-bellissime-per-risolvere-il-problema-sbagliato": SWARM_PROMO,
  "gauntlet-loop-il-prompt-che-lavora-per-ore-e-quando-e-troppo": SWARM_PROMO,
  "sulle-spalle-dei-giganti": SWARM_PROMO,
  "il-cantiere-infinito": SWARM_PROMO,
  "ai-friday-se-vuoi-cambiare-le-cose-cambia": CRESCITA_PROMO,
  "il-software-fatto-con-lai-funziona-ma-e-sicuro-e-in-regola": FABRIKA_PROMO,
  "da-un-regalo-di-natale-a-un-business-in-tre-giorni": ESCAPPA_PROMO,
};

export function guidePromoForPost(slug: string): GuidePromo | null {
  return PROMO_BY_POST[slug] ?? null;
}
