import { DesignScripts } from "@/components/design-scripts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { pageMetadata } from "@/config/seo";
import { formatBlogDate, getPublishedPosts } from "@/lib/blog";
import "@/styles/design/blog.css";

export const metadata = pageMetadata("/blog");

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <SiteHeader current="/blog" ctaHref="/kontakt#upit" />
      <main id="sadrzaj" className="blog-page">
        <section className="board" aria-labelledby="h1">
          <div className="lead-tile" data-reveal="0">
            <h1 id="h1">Blog</h1>
            {posts.length === 0 ? <p className="t-lead">Trenutačno nema objava.</p> : null}
          </div>
        </section>
        {posts.length > 0 ? (
          <section className="board blog-list" aria-label="Objave">
            {posts.map((post, index) => (
              <article className="tile blog-card span-4" data-reveal={index % 8} key={post.slug}>
                <p className="t-small">
                  <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                </p>
                <h2 className="t-h3">
                  <a href={`/blog/${post.slug}`}>{post.title}</a>
                </h2>
                <p className="t-body">{post.summary}</p>
              </article>
            ))}
          </section>
        ) : null}
      </main>
      <SiteFooter />
      <DesignScripts src={["/assets/motion.js", "/assets/v2.js"]} />
    </>
  );
}
