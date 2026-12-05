import { NextResponse } from "next/server";
import { z } from "zod";
import { adminSecret } from "@/server/env";
import { connectDb } from "@/server/db/connect";
import { User } from "@/server/models/user";
import { creditService } from "@/server/services/credit-service";

export const dynamic = "force-dynamic";

const bodySchema = z.object({
  email: z.string().email(),
  credits: z.number().int().min(1).max(100000),
  reason: z.string().optional(),
});

export async function POST(request: Request) {
  const expected = adminSecret();
  const provided = (request.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!expected || provided !== expected) {
    return NextResponse.json(
      { error: { code: "UNAUTHORIZED", message: "admin secret required" } },
      { status: 401 },
    );
  }
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "BAD_QUERY", message: "email and credits required" } },
      { status: 400 },
    );
  }
  await connectDb();
  const user = await User.findOne({ email: parsed.data.email.toLowerCase() });
  if (!user) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "user not found" } }, { status: 404 });
  }
  await creditService.grant(
    String(user._id),
    parsed.data.credits,
    parsed.data.reason ?? "admin grant",
  );
  return NextResponse.json({
    email: user.email,
    credits: await creditService.balance(String(user._id)),
  });
}
