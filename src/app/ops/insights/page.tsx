import { AdminDashboard } from "@/components/admin-dashboard";

export default function InsightsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-saffron">Merchandising</p>
        <h1 className="font-display mt-2 text-4xl">Search intelligence</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Vocabulary opportunities from Find products and v1. This is the retailer artifact.
        </p>
      </div>
      <AdminDashboard />
    </div>
  );
}
