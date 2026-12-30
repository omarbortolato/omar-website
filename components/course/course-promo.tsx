import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Highlight } from "@/components/ui/highlight";
import { LessonVideo } from "@/components/course/lesson-video";

/* I richiami al corso «Effetto Lavatrice» fuori dalla sua pagina. `data-track` conta in
   OpenPanel da quale punto del sito si arriva. */
const COURSE = "/effetto-lavatrice";

/** Home, subito sotto l'apertura: l'anteprima video e l'invito alla prima lezione. */
export function CourseHomeSection() {
  return (
    <section className="bg-gradient-to-br from-primary-800 to-primary-900">
      <div className="container mx-auto grid max-w-5xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:gap-12 md:py-16">
        <div>
          <p className="text-sm font-semibold text-accent-400">Il nuovo corso, Effetto Lavatrice</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl">
            Avvia il programma!{" "}
            <span className="mt-1.5 block leading-[1.3] text-gray-900">
              <Highlight full>E goditi il tempo{"\u00a0"}ritrovato</Highlight>
            </span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-primary-100">
            Per chi arriva a sera stanco e con la lista ancora piena. Il corso lo sto registrando
            adesso: la prima lezione te la mando subito, gratis.
          </p>
          <Button asChild variant="accent" size="lg" className="mt-6 h-12 px-6 font-bold text-gray-900">
            <Link href={COURSE} data-track="course_click" data-place="home">
              Voglio la prima lezione
              <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
        <LessonVideo
          src="/videos/effetto-lavatrice/lesson-1-preview.mp4"
          captions="/videos/effetto-lavatrice/lesson-1-preview.vtt"
          label="I primi 47 secondi della prima lezione del corso Effetto Lavatrice"
        />
      </div>
    </section>
  );
}

/** In fondo a ogni articolo. */
export function CourseArticleCard() {
  return (
    <aside
      aria-label="Il corso Effetto Lavatrice"
      className="mt-14 grid items-center gap-6 rounded-2xl bg-primary-800 p-6 sm:grid-cols-[1fr_200px] md:p-8"
    >
      <div>
        <p className="text-sm font-semibold text-accent-400">Il nuovo corso, Effetto Lavatrice</p>
        <h2 className="mt-2 text-xl font-bold leading-snug text-white md:text-2xl">
          Prepara bene il lavoro una volta, poi lascialo andare
        </h2>
        <p className="mt-3 leading-relaxed text-primary-100">
          Come fai con i panni. La prima lezione dura meno di cinque minuti e te la mando gratis.
        </p>
        <Button asChild variant="accent" size="lg" className="mt-5 font-bold text-gray-900">
          <Link href={COURSE} data-track="course_click" data-place="article">
            Voglio la prima lezione
            <ArrowRight size={16} />
          </Link>
        </Button>
      </div>
      <Image
        src="/images/effetto-lavatrice/lesson-1-poster.jpg"
        alt=""
        width={400}
        height={225}
        className="hidden h-auto w-full rounded-xl sm:block"
      />
    </aside>
  );
}
