"use client";

import { GuestTerminal } from "@/components/guest-terminal";
import { PageIntro } from "@/components/site/page-intro";
import { useLocale } from "./locale-provider";

export function TryExperience() {
  const { t } = useLocale();
  return (
    <div>
      <PageIntro kicker={t.tryKicker} title={t.tryTitle}>
        <p>{t.tryBody}</p>
      </PageIntro>
      <div className="mx-auto max-w-[1440px] px-5 pb-24 md:px-16">
        <GuestTerminal />
      </div>
    </div>
  );
}
