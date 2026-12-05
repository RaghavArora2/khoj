import { LiveTraffic } from "@/components/site/live-traffic";

export default function TrafficPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-saffron">Monitor</p>
        <h1 className="font-display mt-2 text-4xl">Live traffic</h1>
        <p className="mt-2 text-sm text-muted">
          Who is hitting search. Polls every 2.5s. No Redis — Mongo documents with a 14-day TTL.
        </p>
      </div>
      <LiveTraffic />
    </div>
  );
}
