/* ─── Iscritti nel CRM della Hub «Personal brand» ────────────────────────────
   Chi lascia l'email sul sito diventa un lead nella Hub, seguito da Omar: la
   lista d'attesa del corso nella pipeline «Effetto Lavatrice», guide e spremute
   nella loro. Due modi di farsi riconoscere:
   · con HUB_LEAD_SECRET (variabile su Vercel): il modo giusto, accetta anche chi
     non scrive il nome e permette la cancellazione;
   · senza: come una pagina del sito, con l'origine. La Hub allora pretende il nome.
   Se il salvataggio non riesce, chi chiama avvisa Omar per email: niente si perde. */

const HUB_URL = "https://personal.sidelia.it/api/crm/lead/pubblico";
const SITE_ORIGIN = "https://www.omarbortolato.it";

export const HUB_PIPELINE_URL = "https://personal.sidelia.it/crm";

async function send(payload: Record<string, unknown>): Promise<boolean> {
  const secret = process.env.HUB_LEAD_SECRET?.trim();
  try {
    const res = await fetch(HUB_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "omarbortolato.it",
        ...(secret ? { "X-Lead-Secret": secret } : { Origin: SITE_ORIGIN }),
      },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    const body = (await res.json().catch(() => null)) as { ok?: boolean; errori?: string[] } | null;
    if (!res.ok || body?.ok !== true) {
      console.error("[hub-leads] not saved:", res.status, body?.errori ?? "");
      return false;
    }
    return true;
  } catch (error) {
    console.error("[hub-leads] unreachable:", error);
    return false;
  }
}

export function saveLead(lead: {
  email: string;
  name: string;
  guide: string;
  source: string;
  page: string;
  isCourse: boolean;
  marketingConsent: boolean;
}): Promise<boolean> {
  return send({
    modulo: lead.isCourse ? "effetto-lavatrice" : "guide-spremute",
    email: lead.email,
    nome: lead.name,
    // Il modulo dice a cosa serve l'email e porta alla privacy: è la richiesta della persona.
    consenso_privacy: true,
    // Vero solo con la casella facoltativa: la Hub ne registra data e provenienza.
    consenso_email: lead.marketingConsent,
    sito: "omarbortolato.it",
    pagina: lead.page,
    sorgente: lead.source,
    campi: { contenuto: lead.guide },
  });
}

/** Toglie il consenso alle email. Solo con il segreto: senza, risponde false e si avvisa Omar. */
export function revokeEmailConsent(email: string): Promise<boolean> {
  if (!process.env.HUB_LEAD_SECRET) return Promise.resolve(false);
  return send({ modulo: "effetto-lavatrice", email, revoca: true });
}
