import { NextResponse } from "next/server";
import { z } from "zod";
import { requireApiKey } from "@/server/auth/api-key";
import { connectDb } from "@/server/db/connect";
import { errorResponse } from "@/server/http";
import { creditService } from "@/server/services/credit-service";
import { intentService } from "@/server/services/intent-service";
import { hashIp, recordTraffic } from "@/server/services/traffic-service";
import { assertUnderCap } from "@/server/services/usage-service";
import { titleCase, uniqueStrings } from "@/lib/utils";

export const dynamic = "force-dynamic";

const bodySchema = z.object({
  query: z.string().min(1).max(400),
});

export async function POST(request: Request) {
  const started = Date.now();
  try {
    await connectDb();
    const auth = await requireApiKey(request);
    await assertUnderCap();
    const json = await request.json().catch(() => null);
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "BAD_QUERY", message: "query is required" } },
        { status: 400 },
      );
    }
    await creditService.debit(String(auth.user._id), 1, "v1 understand");
    const { intent, source } = await intentService.interpret(parsed.data.query);
    recordTraffic({
      surface: "v1",
      path: "/api/v1/understand",
      method: "POST",
      status: 200,
      latencyMs: Date.now() - started,
      query: parsed.data.query,
      actorType: "key",
      actorLabel: auth.user.email,
      userId: String(auth.user._id),
      keyPrefix: auth.prefix,
      ipHash: hashIp(request),
    });
    return NextResponse.json({
      query: parsed.data.query,
      interpretation: { ...intent, source },
      rewrittenQuery: uniqueStrings([
        intent.canonicalProduct,
        ...intent.synonyms,
        intent.category,
      ]).join(" "),
      explanation: {
        headline: titleCase(intent.canonicalProduct || parsed.data.query),
        alsoKnownAs: intent.synonyms.slice(0, 4).map(titleCase),
        basedOn: intent.explanationCues.join(" + "),
      },
      creditsRemaining: await creditService.balance(String(auth.user._id)),
    });
  } catch (error) {
    return errorResponse(error);
  }
}
