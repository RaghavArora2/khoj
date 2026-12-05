import bcrypt from "bcryptjs";
import { ApiKey } from "../models/api-key";
import { User, type UserDoc } from "../models/user";

export class UnauthorizedError extends Error {
  readonly code = "UNAUTHORIZED";
  constructor(message = "Invalid API key") {
    super(message);
    this.name = "UnauthorizedError";
  }
}

export type AuthedKey = {
  user: UserDoc & { _id: { toString(): string } };
  keyId: string;
  prefix: string;
};

export function readBearer(request: Request): string {
  const header = request.headers.get("authorization") ?? "";
  return header.startsWith("Bearer ") ? header.slice(7).trim() : "";
}

export async function requireApiKey(request: Request): Promise<AuthedKey> {
  const token = readBearer(request);
  if (!token.startsWith("khoj_")) {
    throw new UnauthorizedError("Missing or invalid API key");
  }
  const prefix = token.slice(0, 12);
  const candidates = await ApiKey.find({ prefix, revokedAt: null });
  for (const row of candidates) {
    const ok = await bcrypt.compare(token, row.hash);
    if (!ok) continue;
    const user = await User.findById(row.userId);
    if (!user) throw new UnauthorizedError("User not found");
    await ApiKey.updateOne({ _id: row._id }, { $set: { lastUsedAt: new Date() } });
    return { user, keyId: String(row._id), prefix: row.prefix };
  }
  throw new UnauthorizedError("Invalid API key");
}
