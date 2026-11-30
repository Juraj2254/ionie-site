import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogArticle } from "@/components/blog-article";
import { DesignScripts } from "@/components/design-scripts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { isProduction, OG_IMAGE, SITE_ORIGIN } from "@/config/seo";
import { getAllPosts, getPost } from "@/lib/blog";
import "@/styles/design/blog.css";

export const ensureStatic = "navigation";

export async function generateStaticParams() {
  const posts = await getAllPosts();

  // Cache Components requires one param even while there are no published posts.
  return posts.length > 0 ? posts.map((post) => ({ slug: post.slug })) : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const url = `${SITE_ORIGIN}/blog/${post.slug}`;
  const image = {
    url: post.og ? `${SITE_ORIGIN}${post.og}` : OG_IMAGE.url,
    width: OG_IMAGE.width,
    height: OG_IMAGE.height,
    alt: post.title,
  };
  const canIndex = isProduction && !post.draft && !post.noindex;

  return {
    title: { absolute: `${post.title} | ionie` },
    description: post.summary,
    robots: { index: canIndex, follow: canIndex },
    alternates: {
      canonical: url,
      languages: { hr: url, "x-default": url },
    },
    openGraph: {
      type: "article",
      locale: "hr_HR",
      siteName: "ionie",
      url,
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      authors: ["ionie"],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const url = `${SITE_ORIGIN}/blog/${post.slug}`;
  const organization = { "@type": "Organization", name: "ionie", url: `${SITE_ORIGIN}/` } as const;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    image: post.og ? `${SITE_ORIGIN}${post.og}` : OG_IMAGE.url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: organization,
    publisher: organization,
    inLanguage: "hr",
  };

  return (
    <>
      <SiteHeader current="/blog" ctaHref="/kontakt" />
      <BlogArticle
        title={post.title}
        date={post.date}
        summary={post.summary}
        bodyHtml={post.bodyHtml}
        notice={post.draft || post.noindex ? "Skica. Nije objavljeno." : undefined}
      />
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <DesignScripts src={["/assets/motion.js", "/assets/v2.js"]} />
    </>
  );
}
