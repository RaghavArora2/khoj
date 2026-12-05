import bcrypt from "bcryptjs";
import { createHash, randomBytes } from "node:crypto";
import { ApiKey } from "../models/api-key";
import { MagicLink } from "../models/magic-link";
import { User } from "../models/user";
import { adminEmail, adminPassword } from "../env";
import { creditService, SIGNUP_CREDITS } from "./credit-service";

export class AccountError extends Error {
  constructor(
    message: string,
    readonly code: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "AccountError";
  }
}

export class AccountService {
  async signup(email: string, password: string) {
    const normalized = email.trim().toLowerCase();
    if (!normalized.includes("@") || password.length < 8) {
      throw new AccountError("Valid email and 8+ character password required", "BAD_QUERY", 400);
    }
    const existing = await User.findOne({ email: normalized }).lean();
    if (existing) throw new AccountError("Email already registered", "EMAIL_TAKEN", 409);
    const passwordHash = await bcrypt.hash(password, 10);
    const role = adminEmail() === normalized ? "admin" : "user";
    const user = await User.create({ email: normalized, passwordHash, creditBalance: 0, role });
    await creditService.grant(String(user._id), SIGNUP_CREDITS, "signup grant");
    user.creditBalance = SIGNUP_CREDITS;
    return user;
  }

  async login(email: string, password: string) {
    const normalized = email.trim().toLowerCase();
    const envEmail = adminEmail();
    const envPassword = adminPassword();
    let user = await User.findOne({ email: normalized });

    if (envEmail && envPassword && normalized === envEmail && password === envPassword) {
      if (!user) {
        return User.create({
          email: normalized,
          passwordHash: await bcrypt.hash(password, 10),
          creditBalance: 0,
          role: "admin",
        });
      }
      const hashOk = user.passwordHash ? await bcrypt.compare(password, user.passwordHash) : false;
      if (user.role !== "admin" || !hashOk) {
        user.role = "admin";
        user.passwordHash = await bcrypt.hash(password, 10);
        await user.save();
      }
      return user;
    }

    if (!user?.passwordHash) throw new AccountError("Invalid email or password", "UNAUTHORIZED", 401);
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new AccountError("Invalid email or password", "UNAUTHORIZED", 401);
    if (envEmail === user.email && user.role !== "admin") {
      user.role = "admin";
      await user.save();
    }
    return user;
  }

  async requestMagicLink(input: { email: string; next?: string; ipHash?: string; origin: string }) {
    const email = input.email.trim().toLowerCase();
    if (!email.includes("@")) throw new AccountError("Valid email required", "BAD_QUERY", 400);
    const hourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const [byEmail, byIp] = await Promise.all([
      MagicLink.countDocuments({ email, createdAt: { $gt: hourAgo } }),
      input.ipHash
        ? MagicLink.countDocuments({ ipHash: input.ipHash, createdAt: { $gt: hourAgo } })
        : Promise.resolve(0),
    ]);
    if (byEmail >= 5 || byIp >= 10) {
      throw new AccountError("Too many sign-in emails this hour. Try again later.", "RATE_LIMITED", 429);
    }
    const token = randomBytes(32).toString("hex");
    const tokenHash = createHash("sha256").update(token).digest("hex");
    const next = safeNext(input.next);
    await MagicLink.create({
      email,
      tokenHash,
      ipHash: input.ipHash ?? "",
      next,
      expiresAt: new Date(Date.now() + 20 * 60 * 1000),
    });
    const url = new URL("/api/auth/magic/callback", input.origin);
    url.searchParams.set("token", token);
    if (next) url.searchParams.set("next", next);
    return { email, link: url.toString() };
  }

  async consumeMagicLink(token: string) {
    const tokenHash = createHash("sha256").update(token).digest("hex");
    const row = await MagicLink.findOne({ tokenHash });
    if (!row || row.consumedAt || row.expiresAt.getTime() < Date.now()) {
      throw new AccountError("This sign-in link is invalid or expired.", "UNAUTHORIZED", 401);
    }
    row.consumedAt = new Date();
    await row.save();
    let user = await User.findOne({ email: row.email });
    if (!user) {
      const role = adminEmail() === row.email ? "admin" : "user";
      user = await User.create({ email: row.email, creditBalance: 0, role });
      await creditService.grant(String(user._id), SIGNUP_CREDITS, "signup grant");
      user.creditBalance = SIGNUP_CREDITS;
    } else if (adminEmail() === user.email && user.role !== "admin") {
      user.role = "admin";
      await user.save();
    }
    return { user, next: safeNext(row.next) };
  }

  async createKey(userId: string, name: string) {
    const secret = `khoj_${randomBytes(24).toString("hex")}`;
    const prefix = secret.slice(0, 12);
    const hash = await bcrypt.hash(secret, 10);
    const row = await ApiKey.create({
      userId,
      name: name.trim() || "Default",
      prefix,
      hash,
    });
    return {
      id: String(row._id),
      name: row.name,
      prefix,
      secret,
      createdAt: row.createdAt,
    };
  }

  async listKeys(userId: string) {
    const rows = await ApiKey.find({ userId, revokedAt: null }).sort({ createdAt: -1 }).lean();
    return rows.map((row) => ({
      id: String(row._id),
      name: row.name,
      prefix: row.prefix,
      lastUsedAt: row.lastUsedAt ? new Date(row.lastUsedAt).toISOString() : null,
      createdAt: row.createdAt ? new Date(row.createdAt).toISOString() : "",
    }));
  }

  async revokeKey(userId: string, keyId: string) {
    const result = await ApiKey.updateOne(
      { _id: keyId, userId, revokedAt: null },
      { $set: { revokedAt: new Date() } },
    );
    if (result.modifiedCount === 0) {
      throw new AccountError("Key not found", "NOT_FOUND", 404);
    }
  }
}

export const accountService = new AccountService();

function safeNext(raw?: string): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return "";
  return raw;
}
