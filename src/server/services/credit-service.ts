import { Types } from "mongoose";
import { InsufficientCreditsError } from "../errors";
import { CreditLedger } from "../models/credit-ledger";
import { User } from "../models/user";

export const SIGNUP_CREDITS = 50;

export const CREDIT_PACKS = {
  starter: { credits: 500, amountUsd: 5, label: "Starter" },
  growth: { credits: 2500, amountUsd: 20, label: "Growth" },
} as const;

export type CreditPackId = keyof typeof CREDIT_PACKS;

export class CreditService {
  async grant(userId: string, amount: number, reason: string, stripeSessionId?: string) {
    await User.updateOne({ _id: userId }, { $inc: { creditBalance: amount } });
    await CreditLedger.create({
      userId: new Types.ObjectId(userId),
      type: stripeSessionId ? "purchase" : "grant",
      amount,
      reason,
      stripeSessionId,
    });
  }

  async debit(userId: string, amount: number, reason: string): Promise<number> {
    const user = await User.findOneAndUpdate(
      { _id: userId, creditBalance: { $gte: amount } },
      { $inc: { creditBalance: -amount } },
      { returnDocument: "after" },
    );
    if (!user) throw new InsufficientCreditsError();
    await CreditLedger.create({
      userId: new Types.ObjectId(userId),
      type: "debit",
      amount: -amount,
      reason,
    });
    return user.creditBalance;
  }

  async balance(userId: string): Promise<number> {
    const user = await User.findById(userId).lean();
    return user?.creditBalance ?? 0;
  }

  async history(userId: string, limit = 20) {
    const rows = await CreditLedger.find({ userId }).sort({ createdAt: -1 }).limit(limit).lean();
    return rows.map((row) => ({
      id: String(row._id),
      type: row.type,
      amount: row.amount,
      reason: row.reason,
      createdAt: row.createdAt ? new Date(row.createdAt).toISOString() : "",
    }));
  }

  async alreadyPurchased(stripeSessionId: string): Promise<boolean> {
    const existing = await CreditLedger.findOne({ stripeSessionId }).lean();
    return Boolean(existing);
  }
}

export const creditService = new CreditService();
