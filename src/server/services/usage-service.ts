import { AiUsage } from "../models/ai-usage";
import { BudgetExceededError } from "../errors";

const MODEL_RATES: Record<string, { input: number; output: number }> = {
  "gpt-4o-mini": { input: 0.15 / 1_000_000, output: 0.6 / 1_000_000 },
  "text-embedding-3-small": { input: 0.02 / 1_000_000, output: 0 },
};

let spentOverride: number | null = null;

export function setSpentOverrideForTests(value: number | null): void {
  spentOverride = value;
}

export function spendCapUsd(): number {
  return Number(process.env.OPENAI_SPEND_CAP_USD ?? 5);
}

export function spendCutoverUsd(): number {
  return Number(process.env.OPENAI_SPEND_CUTOVER_USD ?? 4.5);
}

export function estimateUsd(
  model: string,
  promptTokens: number,
  completionTokens: number,
): number {
  const rates = MODEL_RATES[model] ?? MODEL_RATES["gpt-4o-mini"];
  return promptTokens * rates.input + completionTokens * rates.output;
}

export async function getSpentUsd(): Promise<number> {
  if (spentOverride !== null) return spentOverride;
  const rows = await AiUsage.aggregate<{ total: number }>([
    { $group: { _id: null, total: { $sum: "$estimatedUsd" } } },
  ]);
  return rows[0]?.total ?? 0;
}

export async function assertUnderCap(): Promise<void> {
  const spent = await getSpentUsd();
  if (spent >= spendCutoverUsd()) {
    throw new BudgetExceededError(
      `OpenAI spend $${spent.toFixed(4)} reached the $${spendCutoverUsd().toFixed(2)} cutover (cap $${spendCapUsd()})`,
    );
  }
}

export async function recordUsage(input: {
  model: string;
  purpose: "intent" | "embed" | "recommend";
  promptTokens: number;
  completionTokens: number;
}): Promise<number> {
  const estimatedUsd = estimateUsd(input.model, input.promptTokens, input.completionTokens);
  await AiUsage.create({
    model: input.model,
    purpose: input.purpose,
    promptTokens: input.promptTokens,
    completionTokens: input.completionTokens,
    estimatedUsd,
  });
  return estimatedUsd;
}

export async function usageTotals(): Promise<{
  spentUsd: number;
  capUsd: number;
  cutoverUsd: number;
  remainingUsd: number;
  calls: number;
}> {
  const [spentUsd, calls] = await Promise.all([getSpentUsd(), AiUsage.countDocuments()]);
  const capUsd = spendCapUsd();
  return {
    spentUsd,
    capUsd,
    cutoverUsd: spendCutoverUsd(),
    remainingUsd: Math.max(0, capUsd - spentUsd),
    calls,
  };
}
