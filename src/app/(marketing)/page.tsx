import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { listPosts } from "@/lib/blog";
import { BRAND } from "@/lib/brand";
import { MARKETING_PHOTOS } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${BRAND.name} — ${BRAND.tagline}` },
  description: BRAND.pitch,
  alternates: { canonical: "/" },
};

const rooms = [
  { href: "/try?q=kitchen", label: "Kitchen", photo: MARKETING_PHOTOS.rack },
  { href: "/try?q=home", label: "Home", photo: MARKETING_PHOTOS.home },
  { href: "/try?q=grocery", label: "Grocery", photo: MARKETING_PHOTOS.grocery },
  { href: "/try?q=bathroom", label: "Bathroom", photo: MARKETING_PHOTOS.bath },
];

export default function LandingPage() {
  const posts = listPosts().slice(0, 3);

  return (
    <div>
      <section className="mx-auto grid max-w-[1440px] items-end gap-12 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:px-16 md:py-24">
        <div>
          <p className="reveal text-xs font-semibold uppercase tracking-[0.2em] text-saffron">
            {BRAND.tagline}
          </p>
          <h1 className="reveal reveal-2 font-display mt-6 max-w-5xl text-5xl leading-[1.05] tracking-[-0.02em] md:text-7xl lg:text-[84px] lg:leading-[0.95]">
            You know what you need.
            <br />
            <em>You just don&apos;t know what it&apos;s called.</em>
          </h1>
          <p className="reveal reveal-3 mt-8 max-w-2xl text-lg text-bone/70">
            Describe it the way you would tell a friend. {BRAND.name} names the product and shows
            well-reviewed listings you can open — Amazon, Flipkart, and more.
          </p>
          <div className="reveal reveal-4 mt-10 flex flex-wrap gap-3">
            <Link href="/try" className="bg-saffron px-6 py-3 text-sm text-bone transition hover:brightness-110">
              Find products
            </Link>
            <Link
              href="/product"
              className="border border-bone/40 px-6 py-3 text-sm text-bone transition hover:border-bone"
            >
              How it works
            </Link>
          </div>
        </div>
        <div className="reveal reveal-3 media-frame aspect-[4/5] md:aspect-[5/6]">
          <Image
            src={MARKETING_PHOTOS.hero.src}
            alt={MARKETING_PHOTOS.hero.alt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 45vw"
            className="object-cover"
          />
          <p className="absolute bottom-5 left-5 z-10 max-w-xs text-sm text-bone/90">
            “The basket for washed plates.” “The box that keeps rotis warm.” We know those names.
          </p>
        </div>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto max-w-[1440px] px-5 py-6 md:px-16">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">Same words, two results</p>
          <p className="mt-2 font-display text-2xl md:text-3xl">“bartan rakhne wali tokri”</p>
        </div>
        <div className="mx-auto grid max-w-[1440px] md:grid-cols-2">
          <div className="border-t border-line px-5 py-10 md:border-r md:border-t-0 md:px-16">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Traditional</p>
            <p className="mt-8 font-display text-6xl text-muted">0</p>
            <p className="mt-3 text-sm text-muted">
              Ordinary search looks for those exact words in the title. It finds nothing.
            </p>
          </div>
          <div className="border-t border-line px-5 py-10 md:border-t-0 md:px-16">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-saffron">{BRAND.name}</p>
            <p className="mt-4 text-sm text-bone/70">utensil basket · dish rack · bartan basket</p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="border border-line bg-[#1a1a1a] px-4 py-3 transition hover:border-saffron/50">
                Prestige Countertop Dish Crate
              </li>
              <li className="border border-line bg-[#1a1a1a] px-4 py-3 transition hover:border-saffron/50">
                Prestige Two-Tier Dish Dry Station
              </li>
              <li className="border border-line bg-[#1a1a1a] px-4 py-3 transition hover:border-saffron/50">
                Milton Steel Kitchen Organizer
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-16">
        <p className="text-xs uppercase tracking-[0.16em] text-muted">Start from a room</p>
        <h2 className="font-display mt-3 text-4xl md:text-5xl">Try it with a place in the house.</h2>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {rooms.map((room) => (
            <Link key={room.label} href={room.href} className="group media-frame aspect-[4/5]">
              <Image
                src={room.photo.src}
                alt={room.photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition duration-700 group-hover:scale-[1.05]"
              />
              <p className="absolute bottom-4 left-4 z-10 font-display text-2xl">{room.label}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-12 px-5 py-8 md:grid-cols-3 md:px-16 md:py-16">
        {[
          ["01 Hear you", "We turn your sentence into the product name a store would use."],
          ["02 Find it", "Open real listings with reviews on Amazon, Flipkart, and more."],
          ["03 Remember", "If you say “yes, that’s it,” the next same search is faster and cheaper."],
        ].map(([title, body]) => (
          <div key={title} className="border-t border-line pt-6">
            <h2 className="font-display text-2xl">{title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-bone/70">{body}</p>
          </div>
        ))}
      </section>

      <section className="border-y border-line">
        <div className="mx-auto grid max-w-[1440px] md:grid-cols-2">
          <div className="relative min-h-[320px]">
            <Image
              src={MARKETING_PHOTOS.desk.src}
              alt={MARKETING_PHOTOS.desk.alt}
              fill
              sizes="50vw"
              className="object-cover"
            />
          </div>
          <div className="px-5 py-16 md:px-16">
            <p className="text-xs uppercase tracking-[0.16em] text-saffron">If you run a store</p>
            <h2 className="font-display mt-3 text-4xl">Put this in front of the search you already have.</h2>
            <p className="mt-5 text-bone/70">
              Your customers already type like this. You should not need a chatbot — or to rip out
              Algolia. We sit in front, understand the query, and show you the words they use.
            </p>
            <Link href="/customers" className="mt-8 inline-block text-sm text-saffron">
              Use cases →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-16">
          <h2 className="font-display text-4xl md:text-5xl">Keep your store. Send us the sentence.</h2>
          <p className="mt-4 max-w-xl text-bone/70">
            Checkout stays yours. We only help search understand people.
          </p>
          <pre className="mt-10 overflow-x-auto bg-[#1a1a1a] p-6 text-[13px] leading-7 text-bone/80">
{`curl -X POST $HOST/api/v1/search \\
  -H "Authorization: Bearer khoj_..." \\
  -H "Content-Type: application/json" \\
  -d '{"query":"charger ko table se girne se rokne wala"}'`}
          </pre>
          <Link href="/docs" className="mt-6 inline-block text-sm text-saffron">
            Read the docs →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-16">
        <div className="flex items-end justify-between gap-6">
          <h2 className="font-display text-4xl">From the journal</h2>
          <Link href="/blog" className="text-sm text-saffron">
            All notes →
          </Link>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#1a1a1a]">
                <Image
                  src={post.cover.src}
                  alt={post.cover.alt}
                  fill
                  sizes="33vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.16em] text-muted">{post.cluster}</p>
              <h3 className="font-display mt-2 text-2xl group-hover:text-saffron">{post.title}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-24 md:px-16">
        <h2 className="font-display text-4xl">Try it free. Pay when you plug it in.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            ["Signup", "50 credits", "No card"],
            ["Starter", "500 credits", "$5"],
            ["Growth", "2,500 credits", "$20"],
          ].map(([name, credits, price]) => (
            <div key={name} className="border border-line bg-[#1a1a1a] p-6 transition hover:border-saffron/40">
              <p className="text-xs uppercase tracking-[0.16em] text-muted">{name}</p>
              <p className="mt-3 font-display text-3xl">{price}</p>
              <p className="mt-2 text-sm text-bone/70">{credits}</p>
            </div>
          ))}
        </div>
        <Link href="/pricing" className="mt-8 inline-block text-sm text-saffron">
          Full pricing →
        </Link>
      </section>
    </div>
  );
}
