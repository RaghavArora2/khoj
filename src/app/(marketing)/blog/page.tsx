import type { Metadata } from "next";
import Link from "next/link";
import { CoverImage } from "@/components/site/cover-image";
import { formatPostDate, listPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Search notes",
  description:
    "Practical writing on ecommerce search quality: articulation gap, Hinglish queries, zero-results, Algolia, and vocabulary intelligence. Not a chatbot blog.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  const posts = listPosts();
  const [featured, ...rest] = posts;
  return (
    <div>
      <header className="mx-auto max-w-3xl px-5 py-16 md:px-16 md:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">Journal</p>
        <h1 className="font-display mt-4 text-4xl md:text-6xl">Notes on the language of buying.</h1>
        <p className="mt-6 text-lg text-bone/70">
          For ecommerce PMs and merchandisers. How shoppers ask, why catalogs miss, and what to
          measure. No “AI will change everything” filler.
        </p>
      </header>
      {featured ? (
        <Link
          href={`/blog/${featured.slug}`}
          className="group mx-auto grid max-w-[1440px] items-center gap-10 border-t border-line px-5 py-12 md:grid-cols-[1.15fr_0.85fr] md:px-16 md:py-16"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-saffron">
              Latest · {featured.cluster} · {featured.readMinutes} min
            </p>
            <h2 className="font-display mt-4 text-3xl md:text-5xl group-hover:text-saffron">{featured.title}</h2>
            <p className="mt-4 max-w-xl text-bone/70">{featured.description}</p>
            <p className="mt-5 text-xs text-muted">{formatPostDate(featured.date)}</p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden bg-[#1a1a1a]">
            <CoverImage
              src={featured.cover.src}
              alt={featured.cover.alt}
              sizes="(max-width: 768px) 100vw, 42vw"
              priority
            />
          </div>
        </Link>
      ) : null}
      <div className="mx-auto max-w-3xl border-t border-line px-5 md:px-16">
        {rest.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group grid gap-5 border-b border-line py-8 sm:grid-cols-[128px_1fr] sm:items-start"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#1a1a1a] sm:aspect-square">
              <CoverImage src={post.cover.src} alt={post.cover.alt} sizes="128px" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted">
                {formatPostDate(post.date)} · {post.cluster} · {post.readMinutes} min
              </p>
              <h2 className="font-display mt-2 text-2xl group-hover:text-saffron">{post.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-bone/70">{post.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
