import { NextResponse } from "next/server";
import { errorResponse } from "@/server/http";
import { offerService } from "@/server/services/offer-service";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const term = new URL(request.url).searchParams.get("q")?.trim() ?? "";
    const compare = offerService.linksFor(term);
    if (!compare) {
      return NextResponse.json(
        { error: { code: "BAD_QUERY", message: "q is required" } },
        { status: 400 },
      );
    }
    return NextResponse.json(compare);
  } catch (error) {
    return errorResponse(error);
  }
}
