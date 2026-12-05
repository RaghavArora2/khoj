import { post as articulation } from "./posts/articulation-gap";
import { post as zero } from "./posts/zero-results";
import { post as hinglish } from "./posts/hinglish";
import { post as algolia } from "./posts/algolia";
import { post as vocabulary } from "./posts/vocabulary";
import { post as purpose } from "./posts/purpose";
import { post as metrics } from "./posts/metrics";
import { post as semantic } from "./posts/semantic";
import type { BlogPost } from "./types";

const posts: BlogPost[] = [articulation, zero, hinglish, algolia, vocabulary, purpose, metrics, semantic];

export function listPosts(): BlogPost[] {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
}

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function relatedPosts(post: BlogPost): BlogPost[] {
  return post.related.flatMap((slug) => {
    const found = getPost(slug);
    return found ? [found] : [];
  });
}
