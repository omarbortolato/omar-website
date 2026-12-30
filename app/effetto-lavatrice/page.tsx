import type { Metadata } from "next";
import Image from "next/image";
import { Check, Gift, X } from "lucide-react";
import { AiDisclosure } from "@/components/ui/ai-disclosure";
import { LessonVideo } from "@/components/course/lesson-video";
import { Highlight } from "@/components/ui/highlight";
import { WaitlistForm } from "@/components/course/waitlist-form";

/* Lista d'attesa del corso «Effetto Lavatrice». Il testo è quello approvato da Omar su Notion
   («Pagina della lista d'attesa»): se cambia qui, va cambiato anche lì.
   Il prezzo pieno non si scrive mai barrato finché non è stato davvero applicato. */

export const metadata: Metadata = {
  title: "Effetto Lavatrice: avvia il programma e goditi il tempo ritrovato",
  description:
    "Il corso pratico per organizzarti con principi che non invecchiano e gli strumenti migliori di oggi. La prima lezione è gratis.",
  alternates: { canonical: "https://www.omarbortolato.it/effetto-lavatrice" },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "https://www.omarbortolato.it/effetto-lavatrice",
    title: "Avvia il programma! E goditi il tempo ritrovato",
    description: "Effetto Lavatrice, il corso. La prima lezione è gratis.",
    images: [{ url: "/images/effetto-lavatrice/share.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/images/effetto-lavatrice/share.jpg"] },
};

const MODULES = [
  { title: "Carica la lavatrice", tag: "La testa", body: "Dove finisce il tuo tempo, che cosa ti blocca, perché conviene ragionare come un'azienda anche se sei da solo." },
  { title: "Scegli il programma", tag: "L'ordine", body: "Svuotare la testa, decidere che cosa viene prima, dire di no, avere un calendario che regge gli imprevisti." },
  { title: "Fai partire il lavaggio", tag: "La squadra", body: "Che cosa affidare a un automatismo, all'intelligenza artificiale o a una persona." },
  { title: "Risciacqua e asciuga", tag: "Il controllo", body: "Guardare che cosa torna indietro, correggere, e usare bene il tempo che ti sei ripreso." },
];

const YES = [
  "lavori tanto e a fine giornata non sai dire che cosa hai finito;",
  "hai provato app e liste, e dopo due settimane eri al punto di prima;",
  "l'intelligenza artificiale ti incuriosisce, ma non sai da dove cominciare.",
];
const NO = [
  "cerchi un trucco che funzioni senza fare gli esercizi;",
  "vuoi un corso tecnico sui programmi: qui ne nomino pochi, perché invecchiano in fretta.",
];

const FAQ = [
  { q: "Quando apre il corso?", a: "Quando il primo modulo è finito. Lo sto registrando adesso. Chi è in lista riceve un'email prima degli altri." },
  { q: "Quanto costa?", a: "In pre-lancio 47 €, con il libro in omaggio. Poi 97 €. La data in cui finisce il pre-lancio sarà scritta chiara." },
  { q: "Quando arriva il libro?", a: "Appena è finito. È in corso di completamento: te lo mando in versione digitale, all'indirizzo con cui hai preso il corso." },
  { q: "Se entro in lista devo comprarlo?", a: "No. La prima lezione resta tua e ti cancelli quando vuoi." },
  { q: "Devo essere bravo col computer?", a: "No. Se sai mandare un'email sei a posto." },
  { q: "Quanto tempo mi porta via?", a: "Cinque o sei minuti di video per lezione, più l'esercizio. Una alla volta, quando riesci." },
  { q: "È un corso teorico?", a: "No. Ogni lezione ti lascia qualcosa di scritto: una lista, una frase, una decisione." },
];

const h2 = "text-2xl font-bold tracking-tight text-gray-900 md:text-3xl";
const p = "mt-4 text-lg leading-relaxed text-gray-600";

export default function EffettoLavatricePage() {
  return (
    <>
      {/* 1. In alto */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50/40">
        <div className="container mx-auto grid max-w-5xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-800">
              Effetto Lavatrice, il corso
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-gray-900 md:text-5xl">
              Avvia il programma!{" "}
              <span className="block">
                <Highlight>E goditi il tempo{"\u00a0"}ritrovato</Highlight>
              </span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-gray-600">
              È il corso che sto registrando per chi arriva a sera stanco e con la lista ancora
              piena. Entra in lista d&apos;attesa: la prima lezione te la mando subito, gratis.
            </p>
            <div className="mt-6">
              <WaitlistForm source="effetto-lavatrice-alto" />
            </div>
          </div>
          <div>
            <LessonVideo
              src="/videos/effetto-lavatrice/lesson-1-preview.mp4"
              captions="/videos/effetto-lavatrice/lesson-1-preview.vtt"
              label="I primi 47 secondi della prima lezione"
            />
            <p className="mt-3 text-center text-sm text-gray-500">
              I primi 47 secondi. La lezione intera dura meno di cinque minuti: ti servono un foglio
              e una penna.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Ti suona familiare? */}
      <section className="container mx-auto max-w-3xl px-4 py-14 md:py-16">
        <h2 className={h2}>Ti suona familiare?</h2>
        <p className={p}>
          Hai riscritto la stessa email di martedì scorso. Hai copiato i numeri da un foglio a un
          altro. Hai cercato per dieci minuti un file che avevi salvato in un posto sicurissimo.
        </p>
        <p className={p}>Poi guardi l&apos;orologio e sono le sette.</p>
        <p className={p}>
          Una volta anche i panni si lavavano così: più panni, più ore. Poi è arrivato un pulsante.
          Il lavoro si prepara bene all&apos;inizio, e dopo va avanti mentre tu fai altro.
        </p>
        <p className={p}>Il corso insegna questo, applicato alle tue giornate.</p>
      </section>

      {/* 3. I principi */}
      <section className="bg-primary-800 text-white">
        <div className="container mx-auto max-w-3xl px-4 py-14 md:py-16">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Gli strumenti cambiano. I principi restano.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-blue-100">
            Fra un anno i programmi di oggi avranno un altro nome, un altro prezzo, o non ci saranno
            più. Preparare bene il lavoro, decidere che cosa viene prima, affidare il resto e
            controllare che cosa torna indietro: questo valeva prima dei computer e varrà anche dopo.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-blue-100">
            Il corso parte da lì. Poi ti faccio vedere come gli strumenti migliori di oggi ti portano
            più lontano, con gli stessi principi.
          </p>
        </div>
      </section>

      {/* 4. Che cosa c'è dentro */}
      <section className="container mx-auto max-w-5xl px-4 py-14 md:py-16">
        <h2 className={h2}>Che cosa c&apos;è dentro</h2>
        <p className={p}>Trentuno lezioni corte, in quattro moduli.</p>
        <ol className="mt-8 grid gap-5 sm:grid-cols-2">
          {MODULES.map((m, i) => (
            <li key={m.title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-accent-500 font-bold text-gray-900">
                  {i + 1}
                </span>
                <h3 className="text-lg font-bold text-gray-900">{m.title}</h3>
              </div>
              <p className="mt-3 leading-relaxed text-gray-600">
                <strong className="text-gray-900">{m.tag}.</strong> {m.body}
              </p>
            </li>
          ))}
        </ol>
        <p className={`${p} max-w-3xl`}>
          Ogni lezione finisce con un esercizio, al massimo un quarto d&apos;ora. Quasi tutti si fanno
          a penna, su un quaderno da stampare che è compreso nel corso.
        </p>
      </section>

      {/* 5. L'intelligenza artificiale */}
      <section className="container mx-auto max-w-3xl px-4 pb-14 md:pb-16">
        <h2 className={h2}>E l&apos;intelligenza artificiale?</h2>
        <p className={p}>
          C&apos;è, dove serve. In ogni lezione ti dico che cosa conviene fare a mano, che cosa può
          fare lei e che cosa deve restare tuo. Quando non serve, te lo dico e ti spiego perché.
        </p>
        <p className={p}>
          Usata bene è una squadra in più: ti prepara il lavoro e tu decidi. Ma prima bisogna sapere
          che cosa chiederle, e quello si impara con carta e penna.
        </p>
      </section>

      {/* 6. L'offerta */}
      <section id="offer" className="bg-accent-50">
        <div className="container mx-auto grid max-w-5xl items-center gap-8 px-4 py-14 md:grid-cols-[1fr_1.15fr] md:py-16">
          <div className="mx-auto w-full max-w-[340px]">
            <Image
              src="/images/effetto-lavatrice/book-mockup.png"
              alt="Il libro Effetto Lavatrice di Omar Bortolato: in copertina l'oblò di una lavatrice che si apre su un deserto di notte"
              width={800}
              height={880}
              className="h-auto w-full"
            />
            <p className="text-center text-xs text-gray-500">
              Copertina provvisoria. Libro in corso di completamento.
            </p>
          </div>
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-3 py-1 text-sm font-bold text-gray-900">
              <Gift size={14} /> Offerta di pre-lancio
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              Il corso. Più il libro in omaggio.
            </h2>
            <p className="mt-4 flex items-baseline gap-3">
              <span className="text-6xl font-extrabold tracking-tight text-primary-800">47 €</span>
              <span className="text-lg text-gray-600">tutto insieme. Poi 97 €.</span>
            </p>
            <ul className="mt-6 space-y-3 text-lg leading-relaxed text-gray-700">
              {[
                "Trentuno lezioni corte in quattro moduli, che escono man mano",
                "Il quaderno degli esercizi, da stampare",
                "In omaggio il romanzo breve Effetto Lavatrice, in digitale, appena è finito",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check size={20} className="mt-1 flex-shrink-0 text-green-700" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-gray-600">
              Adesso non paghi niente. Entri in lista, guardi la prima lezione, e quando apre il
              pre-lancio lo sai prima degli altri.
            </p>
            <a
              href="#join"
              className="mt-6 inline-flex h-12 items-center rounded-md bg-primary-800 px-8 font-semibold text-white transition-colors hover:bg-primary-700"
            >
              Voglio entrare in lista
            </a>
          </div>
        </div>
      </section>

      {/* 7. Fa per te? */}
      <section className="container mx-auto max-w-5xl px-4 py-14 md:py-16">
        <h2 className={h2}>Fa per te?</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
            <h3 className="text-lg font-bold text-gray-900">Sì, se:</h3>
            <ul className="mt-4 space-y-3 leading-relaxed text-gray-700">
              {YES.map((t) => (
                <li key={t} className="flex gap-3"><Check size={18} className="mt-1 flex-shrink-0 text-green-700" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
            <h3 className="text-lg font-bold text-gray-900">Lascia perdere, se:</h3>
            <ul className="mt-4 space-y-3 leading-relaxed text-gray-700">
              {NO.map((t) => (
                <li key={t} className="flex gap-3"><X size={18} className="mt-1 flex-shrink-0 text-gray-500" />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8. Chi te lo racconta */}
      <section className="bg-gray-50">
        <div className="container mx-auto grid max-w-5xl gap-8 px-4 py-14 md:grid-cols-[240px_1fr] md:py-16">
          <Image
            src="/images/omar-profile.jpg"
            alt="Omar Bortolato"
            width={480}
            height={480}
            className="aspect-square w-40 rounded-2xl object-cover md:w-full"
          />
          <div>
            <h2 className={h2}>Chi te lo racconta</h2>
            <p className={p}>
              Sono Omar Bortolato. Lavoro nell&apos;IT da diciotto anni (così tanto? 😱) e non sono un
              programmatore. Ho sempre odiato fare due volte la stessa cosa, così ho passato le sere
              a costruire automatismi: prima con i fogli di calcolo, oggi con l&apos;intelligenza
              artificiale.
            </p>
            <p className={p}>
              Mi piace imparare qualcosa di nuovo ogni giorno e sono un ottimista nato. Qualche anno
              fa, per sfida, ho creato la prima versione di questo corso: un PC, un telefono e qualche
              slide. Gli strumenti di allora sono invecchiati, i concetti no. Il metodo regge ancora,
              e adesso lo sto rifacendo in veste moderna, con l&apos;aiuto dell&apos;AI e a velocità
              supersonica.
            </p>
            <p className={p}>
              Se temi le sveglie alle quattro e le docce fredde, tranquillo: fino a qualche anno fa la
              mia suonava alle nove meno dieci. Non dico che non servano, anzi 🙂 Qui però impari a
              recuperare tempo nella tua settimana senza stravolgerti la vita.
            </p>
          </div>
        </div>
      </section>

      {/* 9. Domande */}
      <section className="container mx-auto max-w-3xl px-4 py-14 md:py-16">
        <h2 className={h2}>Domande</h2>
        <div className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-gray-900">
                {f.q}
                <span aria-hidden className="text-2xl font-light text-primary-800 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-gray-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 10. In fondo */}
      <section id="join" className="scroll-mt-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50/40">
        <div className="container mx-auto max-w-2xl px-4 py-14 md:py-20">
          <h2 className={h2}>Comincia da un foglio</h2>
          <p className={p}>
            Nella prima lezione ti chiedo di scrivere due righe: quante ore vuoi riprenderti, e con
            chi vuoi passarle. Bastano cinque minuti.
          </p>
          <div className="mt-6">
            <WaitlistForm source="effetto-lavatrice-fondo" />
          </div>
          <div className="mt-10">
            <AiDisclosure text="Per testi, grafiche e montaggio mi faccio aiutare dall'intelligenza artificiale. Decido e controllo io." />
          </div>
        </div>
      </section>
    </>
  );
}
