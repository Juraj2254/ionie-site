import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata({ path: "/" });

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="wrap section">
        <h1>Motion that makes the phone ring.</h1>
      </main>
      <SiteFooter />
    </>
  );
}
