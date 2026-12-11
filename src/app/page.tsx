import { HomeStory } from "@/components/home/HomeStory";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata({ path: "/" });

export default function Page() {
  return (
    <>
      <SiteHeader current="/" tone="clear" />
      <main id="content">
        <HomeStory />
      </main>
      <SiteFooter heading={null} />
    </>
  );
}
