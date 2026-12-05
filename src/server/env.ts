export function mongoUri(): string {
  return process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/khoj";
}

export function openaiApiKey(): string | undefined {
  const key = process.env.OPENAI_API_KEY?.trim();
  return key ? key : undefined;
}

export function intentModel(): string {
  return process.env.OPENAI_INTENT_MODEL ?? "gpt-4o-mini";
}

export function embeddingModel(): string {
  return process.env.OPENAI_EMBEDDING_MODEL ?? "text-embedding-3-small";
}

export function isAiConfigured(): boolean {
  return Boolean(openaiApiKey());
}

export function sessionSecret(): string {
  return process.env.SESSION_SECRET ?? "khoj-dev-session-secret-change-me-32chars";
}

export function adminSecret(): string | undefined {
  const value = process.env.ADMIN_SECRET?.trim();
  return value ? value : undefined;
}

export function adminEmail(): string | undefined {
  const value = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  return value ? value : undefined;
}

export function adminPassword(): string | undefined {
  const value = process.env.ADMIN_PASSWORD?.trim();
  return value ? value : undefined;
}

export function stripeSecretKey(): string | undefined {
  const value = process.env.STRIPE_SECRET_KEY?.trim();
  return value ? value : undefined;
}

export function isStripeConfigured(): boolean {
  return Boolean(stripeSecretKey() && process.env.STRIPE_WEBHOOK_SECRET?.trim());
}

export function resendApiKey(): string | undefined {
  const value = process.env.RESEND_API_KEY?.trim();
  return value ? value : undefined;
}

export function emailFrom(): string {
  return process.env.EMAIL_FROM?.trim() || "Artha <onboarding@resend.dev>";
}
