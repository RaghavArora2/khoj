import Link from "next/link";
import { MarketingHeader } from "@/components/site/marketing-header";
import { MarketingFooter } from "@/components/site/marketing-footer";

const nav = [
  { href: "/docs#auth", label: "Authentication" },
  { href: "/docs#search", label: "Search" },
  { href: "/docs#understand", label: "Understand" },
  { href: "/docs#events", label: "Events" },
  { href: "/docs#catalog", label: "Catalog" },
  { href: "/docs#usage", label: "Usage" },
  { href: "/docs#errors", label: "Errors" },
];

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-col bg-[#0a0a0a] text-bone">
      <MarketingHeader />
      <div className="mx-auto flex w-full max-w-[1440px] flex-1">
        <aside className="hidden w-56 shrink-0 border-r border-line md:block">
          <p className="px-6 pt-8 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Docs</p>
          <nav className="flex flex-col gap-1 p-3 text-sm">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="px-3 py-2 text-bone/70 hover:text-bone">
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
      <MarketingFooter />
    </div>
  );
}
