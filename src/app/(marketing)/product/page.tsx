import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/site/page-intro";
import { BRAND } from "@/lib/brand";
import { MARKETING_PHOTOS } from "@/lib/site";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Artha understands messy product search — then finds listings or searches your catalog. Not a chatbot.",
  alternates: { canonical: "/product" },
};

export default function ProductPage() {
  return (
    <div>
      <PageIntro kicker="How it works" title="You talk. We name the product.">
        <p>
          People search by the job (“keep rotis warm”), the room, or mixed Hindi and English.
          Stores label things with catalog English. {BRAND.name} sits in the middle so those two
          meet.
        </p>
      </PageIntro>
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="media-frame aspect-[16/7]">
          <Image
            src={MARKETING_PHOTOS.search.src}
            alt={MARKETING_PHOTOS.search.alt}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>
      </div>
      <div className="mx-auto mt-16 grid max-w-[1440px] gap-px border-t border-line bg-line md:grid-cols-2">
        {[
          ["Understand", "We read your sentence and return the product type, other names for it, and how sure we are."],
          ["Find", "Open well-reviewed listings — or search a store catalog with those names."],
          ["Learn", "If you confirm a match, we remember it so the next person is faster."],
          ["For stores", "See the words customers use versus the titles on the shelf. That is the useful report."],
        ].map(([title, body]) => (
          <article key={title} className="bg-[#0a0a0a] px-5 py-10 md:px-16">
            <h2 className="font-display text-2xl">{title}</h2>
            <p className="mt-3 text-sm text-bone/70">{body}</p>
          </article>
        ))}
      </div>
      <div className="mx-auto max-w-3xl px-5 py-20 md:px-16">
        <h2 className="font-display text-3xl">What this is not</h2>
        <ul className="mt-6 list-disc space-y-3 pl-5 text-bone/70">
          <li>Not a chatbot. You search, you get products.</li>
          <li>Not a replacement for your current search engine. Keep it. We help the query.</li>
          <li>Not fake store prices. Live listings open on the retailer&apos;s site.</li>
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/try" className="bg-saffron px-6 py-3 text-sm text-bone">
            Find a product
          </Link>
          <Link href="/docs" className="border border-bone/40 px-6 py-3 text-sm">
            Read the docs
          </Link>
        </div>
      </div>
    </div>
  );
}
