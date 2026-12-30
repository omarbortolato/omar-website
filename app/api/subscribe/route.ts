import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { getBook } from "@/lib/books";

import {
  escapeHtml,
  NOTION_VERSION,
  SUBSCRIBERS_DB_ID,
  unsubscribeUrls,
} from "@/lib/subscribers";

const SITE = "https://www.omarbortolato.it";
const COURSE = "effetto-lavatrice";
const LESSON_URL = `${SITE}/effetto-lavatrice/lesson-1`;

/**
 * Il link che finisce nell'email lo decide il server, mai chi chiama la rotta:
 * altrimenti chiunque potrebbe spedire, a nome di Omar, un'email con un link suo.
 * Una guida nuova con un PDF va aggiunta qui.
 */
const DOWNLOADS: Record<string, string> = {
  "come-ho-costruito-questo-sito": `${SITE}/downloads/guida-claude-code.pdf`,
  "la-richiesta-di-crescita": `${SITE}/downloads/la-richiesta-di-crescita.pdf`,
  "governare-swarm-agenti": `${SITE}/downloads/governare-swarm-agenti.pdf`,
  [COURSE]: LESSON_URL,
};

async function resolveDownload(guide: string): Promise<string | null> {
  if (Object.prototype.hasOwnProperty.call(DOWNLOADS, guide)) return DOWNLOADS[guide];
  if (guide.startsWith("spremuta-")) {
    const book = await getBook(guide.slice("spremuta-".length));
    if (book?.pdfUrl) return new URL(book.pdfUrl, SITE).toString();
  }
  return null;
}

export async function POST(request: NextRequest) {
  try {
    const {
      email: rawEmail,
      name: rawName,
      guide: rawGuide,
      source: rawSource,
      marketingConsent,
    } = await request.json() as {
      email?: string;
      name?: string;
      guide?: string;
      source?: string;
      marketingConsent?: boolean;
    };

    const email = typeof rawEmail === "string" ? rawEmail.trim() : "";
    if (email.length > 254 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
      return NextResponse.json({ error: "Email non valida." }, { status: 400 });
    }
    // Nome e provenienza arrivano da fuori: si accorciano qui e si «puliscono» nelle email.
    const name = typeof rawName === "string" ? rawName.trim().slice(0, 80) : "";
    const source =
      typeof rawSource === "string" ? rawSource.replace(/,/g, " ").trim().slice(0, 60) || "sito" : "sito";
    const guide = typeof rawGuide === "string" && rawGuide ? rawGuide : "come-ho-costruito-questo-sito";

    const isBook = guide.startsWith("spremuta-");
    const isCourse = guide === COURSE;
    const finalDownloadUrl = await resolveDownload(guide);
    if (!finalDownloadUrl) {
      return NextResponse.json({ error: "Contenuto non trovato. Riprova fra poco." }, { status: 404 });
    }
    const safeName = escapeHtml(name);
    const unsubscribe = unsubscribeUrls(email);

    // 1. Salva su Notion
    const saved = await saveToNotion({
      email,
      name,
      guide,
      source,
      marketingConsent: marketingConsent === true,
    });

    // 2. Invia email con Resend
    let emailSent = false;
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey && resendKey.length > 0) {
      const resend = new Resend(resendKey);

      try {
        const { data, error } = await resend.emails.send({
          from: "Omar Bortolato <omar@omarbortolato.it>",
          to: [email],
          subject: isCourse
            ? "La prima lezione (e un foglio)"
            : isBook
              ? "🍊 La tua Spremuta è pronta!"
              : "Ecco la tua guida gratuita!",
          html: isCourse
            ? buildCourseEmail(safeName, finalDownloadUrl, unsubscribe?.page ?? null)
            : isBook
              ? buildBookEmail(safeName, finalDownloadUrl, guide)
              : buildGuideEmail(safeName, finalDownloadUrl, GUIDE_TITLES[guide] ?? ""),
          ...(isCourse ? { replyTo: "omarbortolato@gmail.com" } : {}),
          ...(isCourse && unsubscribe
            ? {
                headers: {
                  "List-Unsubscribe": `<${unsubscribe.oneClick}>`,
                  "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
                },
              }
            : {}),
        });
        if (error) {
          console.error("[subscribe] Resend error:", JSON.stringify(error));
        } else {
          console.log("[subscribe] Email sent, id:", data?.id);
          emailSent = true;
        }
      } catch (emailError) {
        console.error("[subscribe] Email sending failed:", emailError);
      }

      // 3. Notifica a Omar per ogni nuovo iscritto
      try {
        const { error: notifyError } = await resend.emails.send({
          from: "Omar Bortolato <omar@omarbortolato.it>",
          to: ["omarbortolato@gmail.com"],
          subject: !saved
            ? `⚠️ Iscritto NON salvato su Notion: ${email}`
            : isCourse
              ? "🧺 Nuovo iscritto a Effetto Lavatrice"
              : isBook
                ? "🍊 Nuova Spremuta scaricata"
                : "📥 Nuovo iscritto guida",
          html: buildNotificationEmail(
            escapeHtml(email),
            safeName,
            escapeHtml(guide),
            isBook,
            escapeHtml(source),
            marketingConsent === true,
            saved
          ),
        });
        if (notifyError) {
          console.error("[subscribe] Notification email error:", JSON.stringify(notifyError));
        }
      } catch (notifyError) {
        console.error("[subscribe] Notification email failed:", notifyError);
      }
    } else {
      console.warn("[subscribe] RESEND_API_KEY not configured — skipping email");
    }

    return NextResponse.json({ success: true, emailSent, downloadUrl: finalDownloadUrl });
  } catch (error) {
    console.error("[subscribe] Unexpected error:", error);
    return NextResponse.json({ error: "Errore interno." }, { status: 500 });
  }
}

// ─── Email templates ──────────────────────────────────────────────────────────

const GUIDE_TITLES: Record<string, string> = {
  "come-ho-costruito-questo-sito": "Come ho costruito questo sito con Claude Code",
  "la-richiesta-di-crescita": "La Richiesta di Crescita",
  "governare-swarm-agenti": "Governare uno swarm di agenti",
};

function buildCourseEmail(name: string, lessonUrl: string, unsubscribeUrl: string | null): string {
  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #111827; line-height: 1.6;">
      <p>Ciao${name ? " " + name : ""},</p>
      <p>ecco la prima lezione di Effetto Lavatrice. Dura meno di cinque minuti.</p>
      <p style="margin: 24px 0;">
        <a href="${lessonUrl}"
           style="background-color: #1E3A8A; color: white; padding: 12px 24px;
                  text-decoration: none; border-radius: 6px; font-weight: bold;
                  display: inline-block;">Guarda la lezione</a>
      </p>
      <p>Prima di premere play prendi un foglio. Alla fine ti chiedo di scrivere due righe: quante ore a settimana vorresti riprenderti, e con chi o per fare cosa. «Stare meglio» non vale. «Mercoledì alle cinque al parco» sì.</p>
      <p>Se ti va, rispondi a questa email e dimmi che cosa hai scritto. Le leggo io.</p>
      <p>Quando apre il corso ti avviso prima degli altri: corso e libro insieme, 47 €.</p>
      <p>A presto,<br/>Omar</p>
      <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 24px 0;" />
      <p style="color: #6B7280; font-size: 12px;">
        Ricevi questa email perché hai chiesto la prima lezione su omarbortolato.it.
        Se non vuoi più essere avvisato, ${
          unsubscribeUrl
            ? `<a href="${unsubscribeUrl}" style="color: #6B7280;">cancellati qui</a>`
            : "rispondi «cancellami»"
        }.
      </p>
    </div>
  `;
}

function buildGuideEmail(name: string, downloadUrl: string, title: string): string {
  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #111827;">
      <h2 style="color: #1E3A8A;">Ciao${name ? " " + name : ""}!</h2>
      <p>Grazie per aver scaricato la guida <strong>"${title}"</strong>.</p>
      <p>Ecco il link diretto per scaricarla:</p>
      <p style="text-align: center; margin: 24px 0;">
        <a href="${downloadUrl}"
           style="background-color: #1E3A8A; color: white; padding: 12px 24px;
                  text-decoration: none; border-radius: 6px; font-weight: bold;
                  display: inline-block;">
          Scarica la guida PDF →
        </a>
      </p>
      <p>Se hai domande o vuoi collaborare, scrivimi su
        <a href="https://www.omarbortolato.it/collabora">omarbortolato.it/collabora</a>.
      </p>
      <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 24px 0;" />
      <p style="color: #6B7280; font-size: 12px;">
        Omar Bortolato — omarbortolato.it<br/>
        AI pratica per chi vuole fare, non solo sapere.
      </p>
    </div>
  `;
}

function buildBookEmail(name: string, downloadUrl: string, guide: string): string {
  // Estrae il titolo dello slug (es. "spremuta-mastery-robert-greene" → "Mastery Robert Greene")
  const bookSlug = guide.replace("spremuta-", "");
  const bookTitle = bookSlug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #111827;">
      <h2 style="color: #1E3A8A;">🍊 Ciao${name ? " " + name : ""}!</h2>
      <p>La tua Spremuta di <strong>${bookTitle}</strong> è pronta.</p>
      <p>Non è un riassunto — è quello che ho capito io, filtrato attraverso la mia esperienza. Leggila con spirito critico e trovaci la tua applicazione.</p>
      <p style="text-align: center; margin: 24px 0;">
        <a href="${downloadUrl}"
           style="background-color: #1E3A8A; color: white; padding: 12px 24px;
                  text-decoration: none; border-radius: 6px; font-weight: bold;
                  display: inline-block;">
          🍊 Scarica la Spremuta PDF →
        </a>
      </p>
      <p style="color: #6B7280; font-size: 14px;">
        Hai letto qualcosa che ti ha colpito in modo diverso da me? Scrivimi —
        le storie vere mi interessano più dei like.
      </p>
      <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 24px 0;" />
      <p style="color: #6B7280; font-size: 12px;">
        Omar Bortolato — omarbortolato.it<br/>
        AI pratica per chi vuole fare, non solo sapere.
      </p>
    </div>
  `;
}

function buildNotificationEmail(
  email: string,
  name: string,
  guide: string,
  isBook: boolean,
  source: string,
  marketingConsent: boolean,
  saved: boolean
): string {
  const label = isBook ? "Spremuta" : "Contenuto";
  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #111827;">
      <h2 style="color: #1E3A8A;">📥 Nuovo iscritto</h2>
      ${saved ? "" : `<p style="background:#FEF3C7;padding:12px;border-radius:6px;"><strong>Non è finito nel database Subscribers.</strong> Va aggiunto a mano. Di solito è perché il collegamento «n8n Content Bot» ha perso l'accesso: Notion › Subscribers › ··· › Connessioni.</p>`}
      <p><strong>Email:</strong> ${email}</p>
      ${name ? `<p><strong>Nome:</strong> ${name}</p>` : ""}
      <p><strong>${label}:</strong> ${guide || "—"}</p>
      <p><strong>Provenienza:</strong> ${source}</p>
      <p><strong>Consenso aggiornamenti:</strong> ${marketingConsent ? "sì" : "no"}</p>
      <p style="margin-top: 24px;">
        <a href="https://www.notion.so/quantum-wealth/c3a083f7da8340bd923d3e4312aafae2"
           style="color: #1E3A8A;">Vedi su Notion →</a>
      </p>
    </div>
  `;
}

// ─── Notion save ──────────────────────────────────────────────────────────────

/**
 * Salva l'iscritto su Notion.
 *
 * Oltre a email e nome registra ciò che serve per agganciare in futuro una sequenza
 * email senza dover rifare nulla:
 *   · Tag provenienza — da quale pagina è arrivata l'iscrizione
 *   · Consenso marketing — spunta separata e facoltativa, mai preselezionata
 *   · Data consenso — quando è stato dato: senza data il consenso non è dimostrabile
 *   · Sequenza / Stato sequenza — restano vuoti finché una sequenza non esiste
 *
 * Il consenso è distinto dalla consegna del file: chi non lo dà riceve comunque
 * il download e non entra in nessuna sequenza.
 */
async function saveToNotion(sub: {
  email: string;
  name: string;
  guide: string;
  source: string;
  marketingConsent: boolean;
}): Promise<boolean> {
  const notionKey = process.env.NOTION_API_KEY;
  if (!notionKey) {
    console.warn("[subscribe] NOTION_API_KEY not configured — skipping Notion save");
    return false;
  }

  const today = new Date().toISOString().split("T")[0];

  try {
    const res = await fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${notionKey}`,
        "Content-Type": "application/json",
        "Notion-Version": NOTION_VERSION,
      },
      body: JSON.stringify({
        parent: { database_id: SUBSCRIBERS_DB_ID },
        properties: {
          Email: {
            title: [{ text: { content: sub.email } }],
          },
          Nome: {
            rich_text: [{ text: { content: sub.name } }],
          },
          Guida: {
            select: { name: sub.guide },
          },
          Data: {
            date: { start: today },
          },
          Source: {
            select: { name: "website" },
          },
          "Tag provenienza": {
            multi_select: [{ name: sub.source }],
          },
          "Consenso marketing": {
            checkbox: sub.marketingConsent,
          },
          ...(sub.marketingConsent
            ? { "Data consenso": { date: { start: today } } }
            : {}),
          "Stato sequenza": {
            select: { name:
                sub.guide === COURSE
                  ? "lista d'attesa"
                  : sub.marketingConsent
                    ? "da agganciare"
                    : "nessuna",
            },
          },
        },
      }),
    });

    if (!res.ok) {
      const body = await res.json();
      console.error("[subscribe] Notion save error:", res.status, body);
      return false;
    }
    return true;
  } catch (error) {
    console.error("[subscribe] Notion save failed:", error);
    return false;
  }
}
