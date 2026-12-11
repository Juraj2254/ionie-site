import { ContactStage } from "@/components/contact/ContactStage";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact",
  description: "Book a call with ionie or send a short message. Tell us what your business does, and who calls you today.",
});

export default function ContactPage() {
  return (
    <>
      <SiteHeader current="/contact" tone="ink" />
      <main id="content">
        <ContactStage />
      </main>
      <SiteFooter heading={null} />
    </>
  );
}
