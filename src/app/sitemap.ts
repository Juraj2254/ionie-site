import type { MetadataRoute } from "next";

import { pages, SITE_ORIGIN } from "@/config/seo";
import { getPublishedPosts } from "@/lib/blog";

/** Static pages plus published posts. Drafts and /blog/predlozak stay out. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();
  const staticPages = Object.keys(pages).map((path) => ({
    url: `${SITE_ORIGIN}${path === "/" ? "/" : path}`,
  }));
  const postPages = posts.map((post) => ({
    url: `${SITE_ORIGIN}/blog/${post.slug}`,
    lastModified: post.date,
  }));

  return [...staticPages, ...postPages];
}
