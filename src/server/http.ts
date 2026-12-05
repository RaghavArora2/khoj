import { NextResponse } from "next/server";
import { BudgetExceededError, ForbiddenError, InsufficientCreditsError, RateLimitedError } from "./errors";
import { UnauthorizedError } from "./auth/api-key";
import { AccountError } from "./services/account-service";

export function errorResponse(error: unknown): NextResponse {
  if (error instanceof RateLimitedError) {
    return NextResponse.json(
      {
        error: {
          code: error.code,
          message: error.message,
          remaining: error.quota?.remaining ?? 0,
          limit: error.quota?.limit,
          resetAt: error.quota?.resetAt,
        },
      },
      { status: 429 },
    );
  }
  if (error instanceof BudgetExceededError) {
    return NextResponse.json(
      { error: { code: error.code, message: error.message } },
      { status: 429 },
    );
  }
  if (error instanceof InsufficientCreditsError) {
    return NextResponse.json(
      { error: { code: error.code, message: error.message } },
      { status: 402 },
    );
  }
  if (error instanceof UnauthorizedError) {
    return NextResponse.json(
      { error: { code: error.code, message: error.message } },
      { status: 401 },
    );
  }
  if (error instanceof ForbiddenError) {
    return NextResponse.json(
      { error: { code: error.code, message: error.message } },
      { status: 403 },
    );
  }
  if (error instanceof AccountError) {
    return NextResponse.json(
      { error: { code: error.code, message: error.message } },
      { status: error.status },
    );
  }
  console.error(error);
  return NextResponse.json(
    { error: { code: "INTERNAL", message: "internal error" } },
    { status: 500 },
  );
}
