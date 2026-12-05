import { NextResponse } from "next/server";
import { getSession } from "@/server/auth/session";
import { connectDb } from "@/server/db/connect";
import { errorResponse } from "@/server/http";
import { accountService } from "@/server/services/account-service";

export const dynamic = "force-dynamic";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const session = await getSession();
    if (!session.userId) {
      return NextResponse.json(
        { error: { code: "UNAUTHORIZED", message: "login required" } },
        { status: 401 },
      );
    }
    const { id } = await context.params;
    await connectDb();
    await accountService.revokeKey(session.userId, id);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
