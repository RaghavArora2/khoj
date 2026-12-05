import Link from "next/link";
import { CoverImage } from "@/components/site/cover-image";
import { JsonLd } from "@/components/site/json-ld";
import { formatPostDate, relatedPosts } from "@/lib/blog";
import { siteUrl } from "@/lib/site";
import type { BlogPost } from "@/lib/blog/types";

export function BlogArticle({ post }: { post: BlogPost }) {
  const url = `${siteUrl()}/blog/${post.slug}`;
  const related = relatedPosts(post);

  return (
    <article>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            dateModified: post.updated,
            author: { "@type": "Organization", name: post.author },
            publisher: { "@type": "Organization", name: "Artha" },
            mainEntityOfPage: url,
            image: post.cover.src,
            keywords: post.keywords.join(", "),
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: post.faq.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          },
        ]}
      />
      <header className="mx-auto max-w-3xl px-5 pt-16 md:px-16 md:pt-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">{post.cluster}</p>
        <h1 className="font-display mt-4 text-4xl leading-[1.1] md:text-5xl">{post.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-bone/70">{post.lede}</p>
        <p className="mt-8 flex flex-wrap gap-x-4 gap-y-1 border-y border-line py-4 text-xs text-muted">
          <span>{formatPostDate(post.date)}</span>
          <span>{post.readMinutes} min read</span>
          <span>{post.author}</span>
        </p>
      </header>
      <div className="mx-auto mt-10 max-w-3xl px-5 md:px-16">
        <div className="relative aspect-[16/9] overflow-hidden bg-[#1a1a1a]">
          <CoverImage src={post.cover.src} alt={post.cover.alt} sizes="(max-width: 768px) 100vw, 768px" priority />
        </div>
      </div>
      <div className="mx-auto max-w-3xl space-y-14 px-5 py-14 md:px-16">
        {post.sections.map((section) => (
          <section key={section.h2}>
            <h2 className="font-display text-2xl md:text-3xl">{section.h2}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="mt-4 text-[17px] leading-8 text-bone/80">
                {paragraph}
              </p>
            ))}
            {section.list ? (
              <ul className="mt-5 space-y-3 border-l border-line pl-5 text-[17px] leading-8 text-bone/80">
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            {section.note ? (
              <p className="mt-6 border-l-2 border-saffron bg-[#141414] px-4 py-3 text-sm leading-6 text-bone/85">
                {section.note}
              </p>
            ) : null}
          </section>
        ))}
        <section>
          <h2 className="font-display text-2xl md:text-3xl">Questions people ask</h2>
          {post.faq.map((item) => (
            <div key={item.q} className="mt-6 border-t border-line pt-6">
              <h3 className="text-lg font-medium">{item.q}</h3>
              <p className="mt-2 text-[17px] leading-8 text-bone/80">{item.a}</p>
            </div>
          ))}
        </section>
        <p className="text-sm text-bone/70">
          See it on queries that were not stuffed with vernacular:{" "}
          <Link href="/try" className="text-saffron">
            try Find products
          </Link>
          . API in the{" "}
          <Link href="/docs" className="text-saffron">
            docs
          </Link>
          .
        </p>
      </div>
      {related.length ? (
        <aside className="border-t border-line">
          <div className="mx-auto max-w-3xl px-5 py-14 md:px-16">
            <p className="text-xs uppercase tracking-[0.16em] text-muted">Keep reading</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {related.map((item) => (
                <Link key={item.slug} href={`/blog/${item.slug}`} className="group">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#1a1a1a]">
                    <CoverImage src={item.cover.src} alt={item.cover.alt} sizes="(max-width: 640px) 100vw, 360px" />
                  </div>
                  <p className="mt-3 text-xs uppercase tracking-[0.16em] text-muted">{item.cluster}</p>
                  <h3 className="font-display mt-1 text-xl group-hover:text-saffron">{item.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      ) : null}
    </article>
  );
}
