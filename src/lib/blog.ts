/**
 * Blog posts for this build. Empty: do not invent published articles (AC-9).
 * The post template lives at /blog/predlozak and is not listed in the sitemap.
 */
export type BlogPost = {
  title: string;
  description: string;
  date: string;
  body: string;
};

export const POSTS: Record<string, BlogPost> = {};
