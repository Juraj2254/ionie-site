import "server-only";

import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import matter from "gray-matter";
import { marked } from "marked";
import { z } from "zod";

const BLOG_DIRECTORY = path.join(process.cwd(), "content", "blog");
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const frontmatterSchema = z.object({
  title: z.string().trim().min(1),
  date: z.iso.date(),
  summary: z.string().trim().min(1),
  og: z.string().regex(/^\/og\/[a-z0-9_-]+\.(?:jpe?g|png|webp)$/i).optional(),
  draft: z.boolean().default(false),
  noindex: z.boolean().default(false),
});

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  og?: string;
  draft: boolean;
  noindex: boolean;
  bodyHtml: string;
};

function readPost(fileName: string): BlogPost {
  const slug = fileName.replace(/\.md$/, "");
  if (!SLUG_PATTERN.test(slug) || slug === "predlozak") {
    throw new Error(`Neispravan blog slug: ${slug}`);
  }

  const source = readFileSync(path.join(BLOG_DIRECTORY, fileName), "utf8");
  const { data, content } = matter(source);
  const metadata = frontmatterSchema.parse(data);
  if (!content.trim()) {
    throw new Error(`Nedostaje tekst blog objave: ${fileName}`);
  }

  return {
    slug,
    ...metadata,
    bodyHtml: marked.parse(content, { async: false, gfm: true }),
  };
}

function readPosts(): BlogPost[] {
  if (!existsSync(BLOG_DIRECTORY)) return [];

  return readdirSync(BLOG_DIRECTORY, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => readPost(entry.name))
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

/** All repository posts, including noindex drafts available for direct preview. */
export async function getAllPosts(): Promise<BlogPost[]> {
  "use cache";
  return readPosts();
}

/** Only approved posts appear on the index and in the sitemap. */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  "use cache";
  const posts = await getAllPosts();
  return posts.filter((post) => !post.draft && !post.noindex);
}

export async function getPost(slug: string): Promise<BlogPost | null> {
  "use cache";
  const posts = await getAllPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}

export function formatBlogDate(date: string): string {
  return new Intl.DateTimeFormat("hr-HR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00.000Z`));
}
