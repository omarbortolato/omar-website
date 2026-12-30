import type { ReactNode } from "react";

/* Una passata di evidenziatore giallo, a mano: bordi irregolari, un po' storta, più carica
   dove la punta torna indietro. È lo sfondo di ogni riga (box-decoration-break), quindi
   regge anche quando la frase va a capo sul telefono. Il testo resta testo. */
const STROKE = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 60" preserveAspectRatio="none"><path d="M3 17 C40 10 95 14 150 10 S270 6 330 8 S392 5 397 9 C395 17 399 25 396 33 S399 46 394 51 C340 55 290 50 225 54 S95 58 48 54 S8 58 5 52 C8 43 1 36 4 29 S1 21 3 17Z" fill="#fde047"/><path d="M6 40 C90 34 190 42 280 36 S372 38 395 34 L394 50 C330 54 270 49 210 53 S70 56 7 52Z" fill="#facc15" opacity=".55"/></svg>`
)}")`;

/** `full`: la passata copre tutta la riga; serve su fondo scuro, dove il testo che esce non si legge. */
export function Highlight({ children, full = false }: { children: ReactNode; full?: boolean }) {
  return (
    <span
      style={{
        backgroundImage: STROKE,
        backgroundRepeat: "no-repeat",
        backgroundSize: full ? "100% 108%" : "100% 82%",
        backgroundPosition: full ? "0 50%" : "0 72%",
        padding: full ? "0 .28em" : "0 .18em",
        margin: full ? "0" : "0 -.18em",
        WebkitBoxDecorationBreak: "clone",
        boxDecorationBreak: "clone",
      }}
    >
      {children}
    </span>
  );
}
