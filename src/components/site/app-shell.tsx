import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { LogoutButton } from "./logout-button";

export function AppShell({
  title,
  nav,
  email,
  children,
}: {
  title: string;
  nav: Array<{ href: string; label: string }>;
  email: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-full bg-[#0a0a0a] text-bone">
      <aside className="hidden w-56 shrink-0 border-r border-line md:block">
        <div className="border-b border-line px-5 py-5">
          <Link href="/" className="font-display text-xl">
            {BRAND.name}
          </Link>
          <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">{title}</p>
        </div>
        <nav className="flex flex-col gap-1 p-3 text-sm">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="px-3 py-2 text-bone/80 hover:bg-[#262626] hover:text-bone">
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-line px-5 py-4 text-sm">
          <p className="text-muted">{email}</p>
          <LogoutButton />
        </header>
        <div className="flex-1 px-5 py-8 md:px-10">{children}</div>
      </div>
    </div>
  );
}
