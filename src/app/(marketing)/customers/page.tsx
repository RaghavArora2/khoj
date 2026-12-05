import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/site/page-intro";
import { MARKETING_PHOTOS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Who it's for",
  description:
    "Artha is for anyone who searches by the job, and for stores whose customers do not type catalog titles.",
  alternates: { canonical: "/customers" },
};

const cases = [
  {
    title: "You, looking for something",
    body: "You know the job. You do not know the SKU name. Type it like speech. Open a real listing.",
    photo: MARKETING_PHOTOS.search,
  },
  {
    title: "Home and kitchen stores",
    body: "People ask for the basket by the sink, not “stainless organizer.” Those queries should still find a product.",
    photo: MARKETING_PHOTOS.rack,
  },
  {
    title: "Grocery and everyday goods",
    body: "Brand search already works. Mixed language and “the thing for X” usually does not — until you understand the query.",
    photo: MARKETING_PHOTOS.grocery,
  },
];

export default function CustomersPage() {
  return (
    <div>
      <PageIntro kicker="Who it's for" title="People first. Stores second.">
        <p>
          If you have ever typed a whole sentence into a search box and gotten nothing, this is for
          you.
        </p>
        <p>
          If you run a mid-size home, grocery, or D2C store in India and your catalog is English,
          your customers already search like that. Giant apps staff this problem. You should not
          have to.
        </p>
      </PageIntro>
      <div className="mx-auto grid max-w-[1440px] gap-px border-t border-line bg-line md:grid-cols-3">
        {cases.map((item) => (
          <article key={item.title} className="bg-[#0a0a0a]">
            <div className="relative aspect-[16/11]">
              <Image src={item.photo.src} alt={item.photo.alt} fill sizes="33vw" className="object-cover" />
            </div>
            <div className="px-5 py-8 md:px-8">
              <h2 className="font-display text-2xl">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-bone/70">{item.body}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
