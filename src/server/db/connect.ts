import mongoose from "mongoose";
import { mongoUri } from "../env";
import { ensureAdminUser } from "../services/admin-bootstrap";

type MongoCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

const globalForMongo = globalThis as typeof globalThis & { __khojMongo?: MongoCache };

const cache: MongoCache = globalForMongo.__khojMongo ?? { conn: null, promise: null };
globalForMongo.__khojMongo = cache;

export async function connectDb(): Promise<typeof mongoose> {
  if (cache.conn) return cache.conn;
  if (!cache.promise) {
    cache.promise = mongoose.connect(mongoUri(), {
      bufferCommands: false,
    });
  }
  cache.conn = await cache.promise;
  await ensureAdminUser();
  return cache.conn;
}

export async function disconnectDb(): Promise<void> {
  if (cache.conn) {
    await cache.conn.disconnect();
    cache.conn = null;
    cache.promise = null;
  }
}
