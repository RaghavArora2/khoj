import Link from "next/link";
import { BRAND } from "@/lib/brand";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-col bg-[#0a0a0a] text-bone">
      <header className="border-b border-line px-5 py-5">
        <Link href="/" className="font-display text-2xl">
          {BRAND.name}
        </Link>
      </header>
      <main className="flex flex-1 items-center justify-center px-5 py-16">{children}</main>
    </div>
  );
}
