import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata({ path: "/services", title: "Services" });

export default function Page() {
  return (
    <>
      <SiteHeader current="/services" />
      <main id="content" className="wrap section">
        <h1>Services</h1>
      </main>
      <SiteFooter />
    </>
  );
}
