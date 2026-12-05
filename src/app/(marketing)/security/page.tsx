import type { Metadata } from "next";
import { PageIntro } from "@/components/site/page-intro";

export const metadata: Metadata = {
  title: "Security",
  description: "Hashed API keys, spend cap, locked catalog writes. What Artha stores and what never goes to the model.",
  alternates: { canonical: "/security" },
};

export default function SecurityPage() {
  return (
    <PageIntro kicker="Security" title="Keys hashed. Spend capped. Catalog writes locked.">
      <ul className="list-disc space-y-2 pl-5">
        <li>Integrator API requires a hashed Bearer key</li>
        <li>Sign-in is an emailed one-time link; passwords stay hashed with bcrypt if you set one</li>
        <li>Sessions are httpOnly cookies</li>
        <li>Public catalog write routes return 401</li>
        <li>Platform OpenAI spend hard-stops under a $5 cap</li>
        <li>Find products is intentionally open so a shopper never has to log in</li>
        <li>Do not send emails, phones, or addresses to the model</li>
      </ul>
    </PageIntro>
  );
}
