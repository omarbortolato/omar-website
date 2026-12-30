import type { Metadata } from "next";
import Link from "next/link";
import { LessonVideo } from "@/components/course/lesson-video";

/* La lezione regalata: ci arriva chi si iscrive. Fuori da Google, ma senza password. */
export const metadata: Metadata = {
  title: "Effetto Lavatrice, lezione 1",
  description: "La prima lezione del corso Effetto Lavatrice.",
  robots: { index: false, follow: true },
};

export default function LessonOnePage() {
  return (
    <section className="container mx-auto max-w-4xl px-4 py-10 md:py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary-800">Lezione 1</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
        L&apos;effetto lavatrice
      </h1>
      <p className="mt-3 text-lg text-gray-600">Prima di premere play, prendi un foglio e una penna.</p>
      <div className="mt-6">
        <LessonVideo
          src="/videos/effetto-lavatrice/lesson-1.mp4"
          captions="/videos/effetto-lavatrice/lesson-1.vtt"
          label="Effetto Lavatrice, lezione 1"
        />
      </div>
      <div className="mt-10 rounded-2xl border border-accent-200 bg-accent-50 p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-900">Il tuo esercizio</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-lg leading-relaxed text-gray-700">
          <li>Quante ore a settimana vorresti riprenderti?</li>
          <li>Con chi le passeresti, o per fare che cosa?</li>
        </ol>
        <p className="mt-4 leading-relaxed text-gray-600">
          «Stare meglio» non vale. «Mercoledì alle cinque al parco» sì. Se ti va, rispondi alla mia
          email e dimmi che cosa hai scritto: le leggo io.
        </p>
      </div>
      <p className="mt-8 leading-relaxed text-gray-600">
        Le altre lezioni arrivano con il corso. Se sei in lista ti avviso io; se qualcuno ti ha
        girato questa pagina,{" "}
        <Link href="/effetto-lavatrice#join" className="font-medium text-primary-800 underline underline-offset-2">
          entra in lista anche tu
        </Link>
        .
      </p>
    </section>
  );
}
