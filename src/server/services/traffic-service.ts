import { createHash } from "node:crypto";
import { Types } from "mongoose";
import { TrafficEvent } from "../models/traffic-event";

export type TrafficSurface = "ghar" | "v1" | "console";
export type TrafficActor = "anonymous" | "user" | "key" | "admin";

export function hashIp(request: Request): string {
  const raw = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  if (!raw) return "";
  return createHash("sha256").update(raw).digest("hex").slice(0, 12);
}

export function recordTraffic(input: {
  surface: TrafficSurface;
  path: string;
  method: string;
  status: number;
  latencyMs: number;
  query?: string;
  actorType: TrafficActor;
  actorLabel: string;
  userId?: string;
  keyPrefix?: string;
  ipHash?: string;
}): void {
  void TrafficEvent.create({
    surface: input.surface,
    path: input.path,
    method: input.method,
    status: input.status,
    latencyMs: input.latencyMs,
    query: (input.query ?? "").slice(0, 200),
    actorType: input.actorType,
    actorLabel: input.actorLabel.slice(0, 80),
    userId: input.userId ? new Types.ObjectId(input.userId) : undefined,
    keyPrefix: input.keyPrefix ?? "",
    ipHash: input.ipHash ?? "",
  }).catch(() => undefined);
}

function serialize(row: {
  _id: unknown;
  surface: string;
  path: string;
  method: string;
  status: number;
  latencyMs: number;
  query?: string;
  actorType: string;
  actorLabel: string;
  keyPrefix?: string;
  createdAt?: Date;
}) {
  return {
    id: String(row._id),
    surface: row.surface,
    path: row.path,
    method: row.method,
    status: row.status,
    latencyMs: row.latencyMs,
    query: row.query ?? "",
    actorType: row.actorType,
    actorLabel: row.actorLabel,
    keyPrefix: row.keyPrefix ?? "",
    at: row.createdAt ? new Date(row.createdAt).toISOString() : "",
  };
}

export async function recentTraffic(limit = 40, userId?: string) {
  const filter = userId ? { userId } : {};
  const rows = await TrafficEvent.find(filter).sort({ createdAt: -1 }).limit(limit).lean();
  return rows.map(serialize);
}

export async function trafficSnapshot(userId?: string) {
  const since = new Date(Date.now() - 5 * 60 * 1000);
  const match = userId
    ? { userId: new Types.ObjectId(userId), createdAt: { $gte: since } }
    : { createdAt: { $gte: since } };
  const [total, bySurface, actors, recent] = await Promise.all([
    TrafficEvent.countDocuments(match),
    TrafficEvent.aggregate<{ _id: string; count: number }>([
      { $match: match },
      { $group: { _id: "$surface", count: { $sum: 1 } } },
    ]),
    TrafficEvent.distinct("actorLabel", match),
    recentTraffic(40, userId),
  ]);
  const surfaces = Object.fromEntries(bySurface.map((row) => [row._id, row.count]));
  return {
    windowMinutes: 5,
    requests: total,
    uniqueActors: actors.length,
    ghar: surfaces.ghar ?? 0,
    v1: surfaces.v1 ?? 0,
    console: surfaces.console ?? 0,
    recent,
  };
}
