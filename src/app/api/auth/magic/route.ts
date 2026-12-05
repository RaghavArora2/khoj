import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDb } from "@/server/db/connect";
import { errorResponse } from "@/server/http";
import { sendMagicLinkEmail } from "@/server/mail";
import { accountService } from "@/server/services/account-service";
import { hashIp } from "@/server/services/traffic-service";

export const dynamic = "force-dynamic";

const bodySchema = z.object({
  email: z.string().email(),
  next: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const parsed = bodySchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ error: { code: "BAD_QUERY", message: "Valid email required" } }, { status: 400 });
    }
    await connectDb();
    const origin = new URL(request.url).origin;
    const { link } = await accountService.requestMagicLink({
      email: parsed.data.email,
      next: parsed.data.next,
      ipHash: hashIp(request),
      origin,
    });
    const emailed = await sendMagicLinkEmail(parsed.data.email, link);
    if (!emailed && process.env.NODE_ENV !== "production") {
      console.info(`[magic-link] ${parsed.data.email} ${link}`);
    }
    return NextResponse.json({
      sent: true,
      emailed,
      devLink: !emailed && process.env.NODE_ENV !== "production" ? link : undefined,
    });
  } catch (error) {
    return errorResponse(error);
  }
}
