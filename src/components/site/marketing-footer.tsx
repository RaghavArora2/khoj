"use client";

import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { useLocale } from "@/components/locale-provider";

export function MarketingFooter() {
  const { t } = useLocale();
  const columns = [
    {
      title: t.footerProduct,
      links: [
        { href: "/try", label: t.findProducts },
        { href: "/product", label: t.howItWorks },
        { href: "/blog", label: t.journal },
        { href: "/pricing", label: "Pricing" },
        { href: "/customers", label: "Who it's for" },
      ],
    },
    {
      title: t.footerDevelopers,
      links: [
        { href: "/docs", label: "Documentation" },
        { href: "/changelog", label: "Changelog" },
        { href: "/status", label: "Status" },
      ],
    },
    {
      title: t.footerCompany,
      links: [
        { href: "/about", label: "About" },
        { href: "/security", label: "Security" },
        { href: "/legal/privacy", label: "Privacy" },
        { href: "/legal/terms", label: "Terms" },
      ],
    },
  ];

  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 md:grid-cols-4 md:px-16">
        <div>
          <p className="font-display text-2xl">{BRAND.name}</p>
          <p className="mt-3 max-w-xs text-sm text-muted">{BRAND.tagline}</p>
          <p className="mt-6 text-xs text-muted">Search that understands how people actually talk.</p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{column.title}</p>
            <ul className="mt-4 space-y-2 text-sm text-bone/80">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-bone">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
