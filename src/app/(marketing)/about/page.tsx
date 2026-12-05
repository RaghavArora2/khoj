import type { Metadata } from "next";
import Link from "next/link";
import { CoverImage } from "@/components/site/cover-image";
import { PageIntro } from "@/components/site/page-intro";
import { BRAND } from "@/lib/brand";
import { MARKETING_PHOTOS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${BRAND.name} helps you find a product when you only know the job, not the name.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div>
      <PageIntro kicker="About" title={`${BRAND.name} means meaning.`}>
        <p>
          {BRAND.meaning}. We built this because store search still expects you to know the catalog
          name. Most people do not.
        </p>
        <p>
          You get a search box, not a chatbot. Stores keep their checkout. We help the words in the
          middle.
        </p>
      </PageIntro>
      <div className="mx-auto max-w-[1440px] px-5 pb-8 md:px-16">
        <div className="media-frame aspect-[16/7]">
          <CoverImage
            src={MARKETING_PHOTOS.language.src}
            alt={MARKETING_PHOTOS.language.alt}
            sizes="100vw"
          />
        </div>
      </div>
      <div className="mx-auto max-w-3xl space-y-5 px-5 py-16 text-bone/70 md:px-16">
        <p>
          <Link href="/try" className="text-saffron">
            Find a product
          </Link>
          {" · "}
          <Link href="/blog" className="text-saffron">
            Read the journal
          </Link>
        </p>
      </div>
    </div>
  );
}
