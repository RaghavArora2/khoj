import { NextResponse } from "next/server";
import { requireAdminApi } from "@/server/auth/guards";
import { connectDb } from "@/server/db/connect";
import { errorResponse } from "@/server/http";
import { User } from "@/server/models/user";
import { ApiKey } from "@/server/models/api-key";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDb();
    await requireAdminApi();
    const users = await User.find().sort({ createdAt: -1 }).limit(100).lean();
    const keys = await ApiKey.aggregate<{ _id: unknown; count: number }>([
      { $match: { revokedAt: null } },
      { $group: { _id: "$userId", count: { $sum: 1 } } },
    ]);
    const keyCount = new Map(keys.map((row) => [String(row._id), row.count]));
    return NextResponse.json({
      users: users.map((user) => ({
        id: String(user._id),
        email: user.email,
        role: user.role === "admin" ? "admin" : "user",
        credits: user.creditBalance ?? 0,
        keys: keyCount.get(String(user._id)) ?? 0,
        createdAt: user.createdAt ? new Date(user.createdAt).toISOString() : "",
      })),
    });
  } catch (error) {
    return errorResponse(error);
  }
}
