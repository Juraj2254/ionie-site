import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata({ path: "/contact", title: "Contact" });

export default function Page() {
  return (
    <>
      <SiteHeader current="/contact" />
      <main id="content" className="wrap section">
        <h1>Contact</h1>
      </main>
      <SiteFooter />
    </>
  );
}
