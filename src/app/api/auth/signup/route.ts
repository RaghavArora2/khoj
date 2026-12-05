import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/server/auth/session";
import { connectDb } from "@/server/db/connect";
import { errorResponse } from "@/server/http";
import { accountService } from "@/server/services/account-service";

export const dynamic = "force-dynamic";

const bodySchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export async function POST(request: Request) {
  try {
    const parsed = bodySchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "BAD_QUERY", message: "email and 8+ character password required" } },
        { status: 400 },
      );
    }
    await connectDb();
    const user = await accountService.signup(parsed.data.email, parsed.data.password);
    const session = await getSession();
    session.userId = String(user._id);
    session.email = user.email;
    session.role = user.role === "admin" ? "admin" : "user";
    await session.save();
    return NextResponse.json({
      user: {
        id: String(user._id),
        email: user.email,
        credits: user.creditBalance,
        role: session.role,
      },
    });
  } catch (error) {
    return errorResponse(error);
  }
}
