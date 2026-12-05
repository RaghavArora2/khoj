import { isAiConfigured } from "../env";
import { OpenAiProvider } from "./openai-provider";
import type { AiProvider } from "./types";

let cached: AiProvider | null = null;

export function getAiProvider(): AiProvider | null {
  if (!isAiConfigured()) return null;
  if (!cached) cached = new OpenAiProvider();
  return cached;
}

export function setAiProviderForTests(provider: AiProvider | null): void {
  cached = provider;
}
