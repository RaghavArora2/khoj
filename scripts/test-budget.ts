import { BudgetExceededError } from "../src/server/errors";
import {
  assertUnderCap,
  estimateUsd,
  setSpentOverrideForTests,
  spendCutoverUsd,
} from "../src/server/services/usage-service";

async function main() {
  const cheap = estimateUsd("gpt-4o-mini", 800, 200);
  if (cheap <= 0 || cheap > 0.01) {
    throw new Error(`unexpected estimate ${cheap}`);
  }

  setSpentOverrideForTests(4.51);
  let threw = false;
  try {
    await assertUnderCap();
  } catch (error) {
    threw = error instanceof BudgetExceededError;
  }
  setSpentOverrideForTests(null);
  if (!threw) {
    throw new Error("expected BudgetExceededError at $4.51");
  }

  setSpentOverrideForTests(0.01);
  await assertUnderCap();
  setSpentOverrideForTests(null);

  console.log(
    JSON.stringify({
      ok: true,
      cutoverUsd: spendCutoverUsd(),
      sampleIntentUsd: Number(cheap.toFixed(6)),
    }),
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
