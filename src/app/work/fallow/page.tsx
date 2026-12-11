import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata({ path: "/work/fallow", title: "fallow" });

export default function Page() {
  return (
    <>
      <SiteHeader current="/work" />
      <main id="content" className="wrap section">
        <h1>fallow</h1>
      </main>
      <SiteFooter />
    </>
  );
}
