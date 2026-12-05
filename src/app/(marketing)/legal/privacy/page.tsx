import { PageIntro } from "@/components/site/page-intro";
import { BRAND } from "@/lib/brand";

export default function PrivacyPage() {
  return (
    <PageIntro kicker="Privacy" title="What we store">
      <p>
        Account email, optional password hash, API key hashes, credit ledger, search queries, and
        inferred intent. Sign-in links go to the email you type. An optional pincode on Find
        products stays in your browser and is sent with the lookup so we can prefer listings for
        that city. We do not ask for phone numbers or street addresses. Queries go to the intent
        model. Do not put secrets in a search box.
      </p>
      <p>{BRAND.name} is an early product. This page will get a lawyer pass before a public launch.</p>
    </PageIntro>
  );
}
