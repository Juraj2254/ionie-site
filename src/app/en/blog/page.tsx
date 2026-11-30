import { DesignScripts } from "@/components/design-scripts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata("/blog", "en");

/**
 * Empty index. Chrome only; zero invented posts (AC-9, S8-1, brief §8).
 * Empty-state line approved by Brand Guardian (c2-fix2): „Trenutačno nema objava.“
 */
export default function BlogPage() {
  return (
    <>
      <SiteHeader locale="en" current="/en/blog" ctaHref="/en/kontakt"></SiteHeader>
      <main id="sadrzaj">
        <section className="board" aria-labelledby="h1">
          <div className="lead-tile">
            <h1 id="h1">Blog</h1>
            <p className="t-lead">
              There are no posts yet.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter locale="en"></SiteFooter>
      <DesignScripts src={["/assets/motion.js", "/assets/v2.js"]} />
    </>
  );
}
