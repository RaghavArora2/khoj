import { NextResponse } from "next/server";
import { getSession } from "@/server/auth/session";
import { connectDb } from "@/server/db/connect";
import { User } from "@/server/models/user";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json({ user: null });
  }
  await connectDb();
  const user = await User.findById(session.userId).lean();
  if (!user) return NextResponse.json({ user: null });
  return NextResponse.json({
    user: {
      id: String(user._id),
      email: user.email,
      credits: user.creditBalance,
      role: user.role === "admin" ? "admin" : "user",
    },
  });
}
