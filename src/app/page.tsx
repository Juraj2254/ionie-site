import { HomeStory } from "@/components/home/HomeStory";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { homeJsonLd, pageMetadata } from "@/config/seo";

export const metadata = pageMetadata({ path: "/" });

export default function Page() {
  return (
    <>
      <SiteHeader current="/" tone="clear" />
      <main id="content">
        <HomeStory />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd).replace(/</g, "\\u003c") }} />
      <SiteFooter heading={null} />
    </>
  );
}
