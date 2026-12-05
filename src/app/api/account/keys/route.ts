import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/server/auth/session";
import { connectDb } from "@/server/db/connect";
import { errorResponse } from "@/server/http";
import { accountService } from "@/server/services/account-service";

export const dynamic = "force-dynamic";

async function requireUser() {
  const session = await getSession();
  if (!session.userId) {
    throw Object.assign(new Error("login required"), { status: 401 });
  }
  return session.userId;
}

export async function GET() {
  try {
    await connectDb();
    const userId = await requireUser();
    const keys = await accountService.listKeys(userId);
    return NextResponse.json({ keys });
  } catch (error) {
    if (error && typeof error === "object" && "status" in error) {
      return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "login required" } }, { status: 401 });
    }
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    await connectDb();
    const userId = await requireUser();
    const parsed = z
      .object({ name: z.string().optional() })
      .safeParse(await request.json().catch(() => ({})));
    const created = await accountService.createKey(userId, parsed.success ? parsed.data.name ?? "Default" : "Default");
    return NextResponse.json({ key: created });
  } catch (error) {
    if (error && typeof error === "object" && "status" in error) {
      return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "login required" } }, { status: 401 });
    }
    return errorResponse(error);
  }
}
