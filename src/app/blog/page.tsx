import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata("/blog");

/**
 * Empty index. Chrome only; zero invented posts (AC-9, S8-1, brief §8).
 * Copy is not from design/copy.md — logged in build-notes for Brand Guardian.
 */
export default function BlogPage() {
  return (
    <>
      <SiteHeader current="/blog" ctaHref="/kontakt"></SiteHeader>
      <main id="sadrzaj">
        <section className="board" aria-labelledby="h1">
          <div className="lead-tile">
            <h1 id="h1">Blog</h1>
            <p className="t-lead" data-placeholder="true">
              [PLACEHOLDER] Prvi članak dolazi uskoro.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter></SiteFooter>
    </>
  );
}
