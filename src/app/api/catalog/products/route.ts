import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST() {
  return NextResponse.json(
    {
      error: {
        code: "UNAUTHORIZED",
        message: "Use POST /api/v1/catalog/products with a Khoj API key",
      },
    },
    { status: 401 },
  );
}
