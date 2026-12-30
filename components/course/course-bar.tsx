"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";

/** Striscia blu sopra il menu, su tutte le pagine tranne quelle del corso. Scorre via con la pagina. */
export function CourseBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/effetto-lavatrice") || pathname.startsWith("/unsubscribe")) return null;
  return (
    <Link
      href="/effetto-lavatrice"
      data-track="course_click"
      data-place="bar"
      className="group flex min-h-11 items-center justify-center gap-x-2 bg-primary-800 px-3 py-2 text-center text-[13px] font-medium text-white hover:bg-primary-900 sm:gap-x-3 sm:text-sm"
    >
      <span className="sm:hidden">
        <strong>Effetto Lavatrice</strong>: lezione gratis
      </span>
      <span className="hidden sm:inline">
        Sta arrivando il corso <strong>Effetto Lavatrice</strong>. La prima lezione è gratis.
      </span>
      <span className="inline-flex flex-shrink-0 items-center gap-1 rounded-full bg-accent-500 px-3 py-1 text-xs font-bold text-gray-900">
        Guardala
        <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
