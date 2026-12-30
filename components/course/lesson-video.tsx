/** Video della lezione, servito dal sito. Parte solo se chi guarda preme play. */
export function LessonVideo({ src, captions, label }: { src: string; captions: string; label: string }) {
  return (
    <video
      controls
      playsInline
      preload="none"
      poster="/images/effetto-lavatrice/lesson-1-poster.jpg"
      width={1920}
      height={1080}
      aria-label={label}
      className="aspect-video h-auto w-full rounded-2xl bg-primary-950 shadow-xl"
    >
      <source src={src} type="video/mp4" />
      <track kind="captions" src={captions} srcLang="it" label="Italiano" />
    </video>
  );
}
