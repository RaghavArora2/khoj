import { PageIntro } from "@/components/site/page-intro";
import { BRAND } from "@/lib/brand";

export default function TermsPage() {
  return (
    <PageIntro kicker="Terms" title="Use the API. Don’t poison the demo.">
      <p>
        The sample catalog used for query understanding is a demonstration. Integrator keys are for evaluation. Credits are
        prepaid. {BRAND.name} is provided as-is while we are in MVP.
      </p>
    </PageIntro>
  );
}
