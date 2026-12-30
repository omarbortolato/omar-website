import { NextRequest, NextResponse } from "next/server";
import {
  isValidToken,
  normalizeEmail,
  NOTION_VERSION,
  SUBSCRIBERS_DB_ID,
} from "@/lib/subscribers";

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

  const headers = {
    Authorization: `Bearer ${process.env.NOTION_API_KEY}`,
    "Content-Type": "application/json",
    "Notion-Version": NOTION_VERSION,
  };

  try {
    // Gli indirizzi già in archivio possono avere maiuscole: si cerca «contiene»
    // (Notion non distingue le maiuscole) e poi si confronta l'indirizzo intero.
    let cursor: string | undefined;
    do {
      const res = await fetch(`https://api.notion.com/v1/databases/${SUBSCRIBERS_DB_ID}/query`, {
        method: "POST",
        headers,
        cache: "no-store",
        body: JSON.stringify({
          filter: { property: "Email", title: { contains: email } },
          ...(cursor ? { start_cursor: cursor } : {}),
        }),
      });
      if (!res.ok) throw new Error(`query ${res.status}`);
      const data = (await res.json()) as {
        results: { id: string; properties: { Email?: { title?: { plain_text: string }[] } } }[];
        has_more: boolean;
        next_cursor: string | null;
      };
      for (const row of data.results) {
        const stored = (row.properties.Email?.title ?? []).map((t) => t.plain_text).join("");
        if (normalizeEmail(stored) !== email) continue;
        const upd = await fetch(`https://api.notion.com/v1/pages/${row.id}`, {
          method: "PATCH",
          headers,
          body: JSON.stringify({
            properties: {
              "Consenso marketing": { checkbox: false },
              "Stato sequenza": { select: { name: "cancellato" } },
            },
          }),
        });
        if (!upd.ok) throw new Error(`update ${upd.status}`);
      }
      cursor = data.has_more && data.next_cursor ? data.next_cursor : undefined;
    } while (cursor);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[unsubscribe] failed:", error);
    return NextResponse.json({ error: "Errore interno." }, { status: 500 });
  }
}
