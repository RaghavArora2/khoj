import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST() {
  return NextResponse.json(
    {
      error: {
        code: "UNAUTHORIZED",
        message: "Catalog sync is disabled on the public route. Seed locally with npm run seed.",
      },
    },
    { status: 401 },
  );
}
