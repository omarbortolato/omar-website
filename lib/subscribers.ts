import { createHmac, timingSafeEqual } from "crypto";

/* ─── Iscritti: quello che serve a più di una rotta ──────────────────────────
   Il link «cancellati» deve funzionare con un clic e valere solo per chi lo
   riceve: porta l'indirizzo e una firma. La firma usa una chiave che il server
   ha già, mescolata con un'etichetta: così non serve una variabile in più, e
   dalla firma non si risale alla chiave.                                      */

const SITE = "https://www.omarbortolato.it";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

/** La prima chiave firma; in verifica valgono tutte, così un link già spedito non smette di funzionare. */
function secrets(): string[] {
  return [
    process.env.UNSUBSCRIBE_SECRET,
    process.env.HUB_LEAD_SECRET,
    process.env.NOTION_API_KEY,
  ].filter((s): s is string => Boolean(s));
}

function sign(email: string, secret: string): string {
  return createHmac("sha256", `unsubscribe:${secret}`)
    .update(normalizeEmail(email))
    .digest("hex")
    .slice(0, 40);
}

export function unsubscribeQuery(email: string): string | null {
  const [secret] = secrets();
  return secret ? `e=${encodeURIComponent(normalizeEmail(email))}&t=${sign(email, secret)}` : null;
}

export function unsubscribeUrls(email: string): { page: string; oneClick: string } | null {
  const q = unsubscribeQuery(email);
  return q ? { page: `${SITE}/unsubscribe?${q}`, oneClick: `${SITE}/api/unsubscribe?${q}` } : null;
}

export function isValidToken(email: string, token: string): boolean {
  return secrets().some((secret) => {
    const expected = sign(email, secret);
    return (
      token.length === expected.length && timingSafeEqual(Buffer.from(expected), Buffer.from(token))
    );
  });
}
