import { AppShell } from "@/components/site/app-shell";
import { requireUserPage } from "@/server/auth/guards";

const nav = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/keys", label: "API keys" },
  { href: "/dashboard/usage", label: "Usage" },
  { href: "/dashboard/billing", label: "Billing" },
  { href: "/docs", label: "Docs" },
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUserPage("/dashboard");
  const items = user.role === "admin" ? [...nav, { href: "/ops", label: "Ops" }] : nav;
  return (
    <AppShell title="Console" nav={items} email={user.email}>
      {children}
    </AppShell>
  );
}
