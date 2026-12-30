import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { revokeEmailConsent } from "@/lib/hub-leads";
import { isValidToken, normalizeEmail } from "@/lib/subscribers";

/**
 * Cancellazione con un clic (POST: anche dai programmi di posta, RFC 8058).
 * La GET non cancella nulla: i filtri antispam aprono i link da soli, e
 * cancellerebbero chi non l'ha chiesto. Il link nell'email porta a /unsubscribe.
 */
export async function POST(request: NextRequest) {
  const email = normalizeEmail(request.nextUrl.searchParams.get("e") ?? "");
  const token = request.nextUrl.searchParams.get("t") ?? "";
  if (!email || !isValidToken(email, token)) {
    return NextResponse.json({ error: "Link non valido." }, { status: 400 });
  }

  if (await revokeEmailConsent(email)) return NextResponse.json({ success: true });

  // Chi si cancella non deve restare in lista per un guasto nostro: lo si dice a Omar.
  if (process.env.RESEND_API_KEY) {
    try {
      const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
        from: "Omar Bortolato <omar@omarbortolato.it>",
        to: ["omarbortolato@gmail.com"],
        subject: `⚠️ Da cancellare a mano: ${email}`,
        text: `${email} si è cancellato dal sito, ma la Hub non l'ha registrato. Nella sua scheda del CRM va tolto il consenso alle email.`,
      });
      if (!error) return NextResponse.json({ success: true });
      console.error("[unsubscribe] notify failed:", error);
    } catch (error) {
      console.error("[unsubscribe] notify failed:", error);
    }
  }
  return NextResponse.json({ error: "Errore interno." }, { status: 500 });
}
