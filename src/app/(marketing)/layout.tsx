import { JsonLd } from "@/components/site/json-ld";
import { MarketingFooter } from "@/components/site/marketing-footer";
import { MarketingHeader } from "@/components/site/marketing-header";
import { BRAND } from "@/lib/brand";
import { siteUrl } from "@/lib/site";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  const url = siteUrl();
  return (
    <div className="flex min-h-full flex-col bg-[#0a0a0a] text-bone">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: BRAND.name,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          url,
          description: BRAND.pitch,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />
      <MarketingHeader />
      <main className="flex-1">{children}</main>
      <MarketingFooter />
    </div>
  );
}
