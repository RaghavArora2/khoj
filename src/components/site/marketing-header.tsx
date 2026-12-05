"use client";

import Link from "next/link";
import { useState } from "react";
import { BRAND } from "@/lib/brand";
import { useLocale } from "@/components/locale-provider";

export function MarketingHeader() {
  const { locale, setLocale, t } = useLocale();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "/try", label: t.findProducts },
    { href: "/product", label: t.howItWorks },
    { href: "/blog", label: t.journal },
    { href: "/docs", label: t.docs },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-[#0a0a0a]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-16">
        <Link href="/" className="font-display text-2xl tracking-tight">
          {BRAND.name}
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-bone/80 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-bone">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3 text-sm">
          <button
            type="button"
            onClick={() => setLocale(locale === "en" ? "hi" : "en")}
            className="border border-bone/40 px-3 py-2 text-xs"
            aria-label={locale === "en" ? "हिन्दी" : "English"}
          >
            {locale === "en" ? "हिं" : "EN"}
          </button>
          <Link href="/login" className="hidden border border-bone/40 px-4 py-2 text-bone sm:inline">
            {t.logIn}
          </Link>
          <Link href="/signup" className="bg-saffron px-4 py-2 text-bone">
            {t.getApiKey}
          </Link>
          <button
            type="button"
            className="border border-bone/40 px-3 py-2 text-xs md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={t.menu}
          >
            {t.menu}
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-line px-5 py-4 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block py-2 text-sm text-bone/80"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
