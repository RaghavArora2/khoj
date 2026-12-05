import { NextResponse } from "next/server";
import { establishSession } from "@/server/auth/session";
import { connectDb } from "@/server/db/connect";
import { accountService } from "@/server/services/account-service";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token")?.trim() ?? "";
  const fallback = url.searchParams.get("next") ?? "";
  if (!token) {
    return NextResponse.redirect(new URL("/login?error=missing", url.origin));
  }
  try {
    await connectDb();
    const { user, next } = await accountService.consumeMagicLink(token);
    const session = await establishSession(user);
    const dest = next || fallback;
    const path =
      dest.startsWith("/") && !dest.startsWith("//")
        ? dest
        : session.role === "admin"
          ? "/ops"
          : "/dashboard";
    return NextResponse.redirect(new URL(path, url.origin));
  } catch {
    return NextResponse.redirect(new URL("/login?error=expired", url.origin));
  }
}
