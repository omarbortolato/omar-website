"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/effetto-lavatrice", label: "Corso", featured: true },
  { href: "/about", label: "About" },
  { href: "/progetti", label: "Progetti" },
  { href: "/blog", label: "Blog" },
  { href: "/guide", label: "Guide" },
  { href: "/libri", label: "Libri" },
  { href: "/collabora", label: "Collabora" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
          <Image
            src="/images/logo_omarbortolato.jpg"
            alt="Omar Bortolato"
            height={36}
            width={66}
            className="h-9 w-auto object-contain"
            priority
          />
          <span className="text-sm font-bold tracking-widest text-primary-800 uppercase">
            Omar Bortolato
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                link.featured
                  ? "bg-primary-800 text-white hover:bg-primary-900"
                  : pathname === link.href
                  ? "text-primary-800 bg-primary-50"
                  : "text-gray-600 hover:text-primary-800 hover:bg-gray-50"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA button */}
        <div className="hidden lg:block">
          <Button asChild size="sm" variant="accent">
            <Link href="/collabora">Parliamo</Link>
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden p-2 rounded-md text-gray-600 hover:text-primary-800"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border/40 bg-background px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "block px-3 py-2 rounded-md text-sm font-medium transition-colors",
                link.featured
                  ? "bg-primary-800 text-white hover:bg-primary-900"
                  : pathname === link.href
                  ? "text-primary-800 bg-primary-50"
                  : "text-gray-600 hover:text-primary-800 hover:bg-gray-50"
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2">
            <Button asChild size="sm" variant="accent" className="w-full">
              <Link href="/collabora" onClick={() => setMobileOpen(false)}>
                Parliamo
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
