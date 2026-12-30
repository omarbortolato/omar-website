import type { Metadata } from "next";
import { UnsubscribeButton } from "@/components/course/unsubscribe-button";

export const metadata: Metadata = {
  title: "Cancellati dalla lista",
  robots: { index: false, follow: false },
};

export default function UnsubscribePage({
  searchParams,
}: {
  searchParams: { e?: string; t?: string };
}) {
  return (
    <section className="container mx-auto max-w-xl px-4 py-20 text-center md:py-28">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900">Vuoi cancellarti?</h1>
      <p className="mt-4 leading-relaxed text-gray-600">
        Se confermi, non ricevi più email da me: né gli avvisi sul corso, né gli altri
        aggiornamenti.
      </p>
      <UnsubscribeButton email={String(searchParams.e ?? "")} token={String(searchParams.t ?? "")} />
    </section>
  );
}
