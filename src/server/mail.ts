import { emailFrom, resendApiKey } from "./env";

export async function sendMagicLinkEmail(to: string, link: string): Promise<boolean> {
  const key = resendApiKey();
  if (!key) return false;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: emailFrom(),
      to: [to],
      subject: "Your Artha sign-in link",
      text: `Sign in to Artha:\n\n${link}\n\nThis link expires in 20 minutes. If you did not ask for it, ignore this email.`,
    }),
  });
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Resend failed: ${response.status} ${body}`);
  }
  return true;
}
