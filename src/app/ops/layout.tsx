import { AppShell } from "@/components/site/app-shell";
import { requireAdminPage } from "@/server/auth/guards";

const nav = [
  { href: "/ops", label: "Overview" },
  { href: "/ops/traffic", label: "Live traffic" },
  { href: "/ops/users", label: "Users" },
  { href: "/ops/insights", label: "Search intelligence" },
  { href: "/dashboard", label: "Console" },
];

export default async function OpsLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdminPage();
  return (
    <AppShell title="Ops" nav={nav} email={user.email}>
      {children}
    </AppShell>
  );
}
