import type { MetadataRoute } from "next";
import { listPosts } from "@/lib/blog";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/product",
    "/pricing",
    "/customers",
    "/docs",
    "/security",
    "/about",
    "/try",
    "/blog",
    "/changelog",
    "/status",
    "/legal/privacy",
    "/legal/terms",
  ].map((path) => ({
    url: `${base}${path || "/"}`,
    lastModified: now,
    changeFrequency: path === "/blog" || path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/blog" || path === "/product" || path === "/try" ? 0.9 : 0.6,
  }));

  const posts = listPosts().map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.updated),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...posts];
}
