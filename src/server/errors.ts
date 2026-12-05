export class BudgetExceededError extends Error {
  readonly code = "BUDGET_EXCEEDED";
  constructor(message = "Platform OpenAI spend cap reached") {
    super(message);
    this.name = "BudgetExceededError";
  }
}

export class InsufficientCreditsError extends Error {
  readonly code = "INSUFFICIENT_CREDITS";
  constructor(message = "Out of credits") {
    super(message);
    this.name = "InsufficientCreditsError";
  }
}

export class ForbiddenError extends Error {
  readonly code = "FORBIDDEN";
  constructor(message = "Admin access required") {
    super(message);
    this.name = "ForbiddenError";
  }
}

export class RateLimitedError extends Error {
  readonly code = "RATE_LIMITED";
  constructor(
    message = "Guest search limit reached",
    public quota?: { remaining: number; limit: number; resetAt: string },
  ) {
    super(message);
    this.name = "RateLimitedError";
  }
}
