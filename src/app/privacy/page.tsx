import { PrivacyToc, type TocItem } from "@/components/privacy/PrivacyToc";
import "@/components/privacy/PrivacyPage.css";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { Ring } from "@/components/site/logo";
import { pageMetadata } from "@/config/seo";
import { CALL_HREF, CONTACT_HREF } from "@/config/site";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy notice",
  description: "How we process the personal data you submit through the form on the ionie.io Contact page.",
});

const TOC_ITEMS: readonly TocItem[] = [
  { id: "voditelj", label: "Data controller" },
  { id: "podaci", label: "What data and why" },
  { id: "osnova", label: "Legal basis" },
  { id: "primatelji", label: "Who receives data" },
  { id: "rok", label: "Retention" },
  { id: "prava", label: "Your rights" },
  { id: "prituzba", label: "Complaints" },
  { id: "automatizirano", label: "Automated decision making" },
  { id: "kolacici", label: "Cookies" },
  { id: "pruzatelj", label: "Service provider details" },
];

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader current="/privacy" />
      <main id="content">
        <header className="prv-hero">
          <div className="wrap prv-heroInner">
            <div className="prv-heroCopy">
              <h1>Privacy notice</h1>
              <p className="lead">
                How we process the data you send through the form on the Contact page.
              </p>
              <div className="prv-heroActions">
                <a className="btn" href={CALL_HREF} target="_blank" rel="noopener">
                  <span className="dot dot--live" aria-hidden="true" />
                  Book a call
                </a>
                <a className="btn btn--line" href={CONTACT_HREF}>
                  Get in touch
                </a>
              </div>
            </div>
            <div className="prv-heroRing" aria-hidden="true">
              <Ring mono />
            </div>
          </div>
        </header>

        <div className="wrap section prv-layout">
          <aside>
            <PrivacyToc items={TOC_ITEMS} />
          </aside>

          <article className="prv-body">
            <p className="prv-leadBox">
              This notice explains how we process the personal data you submit through the form on ionie.io, using the Name, Email, and Message fields. It is not a legal basis for processing and is not consent. It does not apply to the product at app.ionie.io, which is a separate service.
            </p>

            <div className="prv-summaryStrip">
              <div className="prv-summaryCard">
                <strong>Three form fields</strong>
                <p>Name, Email, Message. We collect nothing else.</p>
              </div>
              <div className="prv-summaryCard">
                <strong>12 months</strong>
                <p>Retention period for an enquiry that does not lead to work together, from last contact to deletion.</p>
              </div>
            </div>

            <section id="voditelj" className="prv-section" aria-labelledby="h-voditelj">
              <h2 id="h-voditelj">Data controller</h2>
              <p>
                The data controller is the service provider listed under{" "}
                <a className="link" href="#pruzatelj">
                  Service provider details
                </a>
                .
              </p>
              <p>
                To exercise the rights in this notice, use the form on the{" "}
                <a className="link" href={CONTACT_HREF}>
                  Contact page
                </a>
                . No data protection officer has been appointed.
              </p>
            </section>

            <section id="podaci" className="prv-section" aria-labelledby="h-podaci">
              <h2 id="h-podaci">What data we collect and why</h2>
              <p>
                Through the form we receive your name, email address, and message, plus the technical data needed to receive and send it, such as the submission time. We use this data only to respond to your enquiry and, if both parties wish, to prepare a contract for website, video, social media, or advertising work, or for ongoing care after launch. We do not use it for newsletters or advertising, or share it with third parties for marketing purposes.
              </p>
              <p>
                We do not ask for special categories of data under Article 9 GDPR. Please do not include them in your message.
              </p>
              <p>
                You are not legally required to provide this data. Without your name and email address, we cannot respond to your enquiry.
              </p>
            </section>

            <section id="osnova" className="prv-section" aria-labelledby="h-osnova">
              <h2 id="h-osnova">Legal basis</h2>
              <ul>
                <li>
                  Responding to your enquiry and steps towards a possible contract: Article 6(1)(b) of Regulation (EU) 2016/679 (GDPR), taking steps at your request before entering into a contract.
                </li>
                <li>
                  A short record of our correspondence, form security, and any defence of legal claims: Article 6(1)(f) GDPR (legitimate interests). Our interest is in handling enquiries properly and being able to show what was agreed. You have the right to object under Article 21 GDPR.
                </li>
              </ul>
              <p>
                The checkbox below the form confirms that you have read this notice. It does not give consent. This form does not offer a newsletter, and a newsletter subscription is not tied to submitting an enquiry.
              </p>
            </section>

            <section id="primatelji" className="prv-section" aria-labelledby="h-primatelji">
              <h2 id="h-primatelji">Who receives your data and where it is processed</h2>
              <p>
                The data controller can see the data. If an enquiry becomes paid work, the controller&apos;s accountant may see the data needed for invoicing.
              </p>
              <p>
                The form is received on a website hosted by Cloudflare, and enquiry notifications are sent by transactional email through Brevo. The processors are:
              </p>
              <ul>
                <li>
                  <strong>Cloudflare, Inc.</strong>, United States, for website hosting and server-side form processing. Cloudflare may process data outside the European Economic Area. Its safeguards for international transfers are described in{" "}
                  <a className="link" href="https://www.cloudflare.com/privacypolicy/" rel="noopener">
                    Cloudflare’s Privacy Policy
                  </a>
                  .
                </li>
                <li>
                  <strong>Brevo SAS</strong>, Paris, France, for transactional email. The infrastructure required for the service is located in France and Belgium. For its content delivery network, support, and dashboards, Brevo uses subprocessors based in the United States, under standard contractual clauses and, where applicable, the EU-US Data Privacy Framework.
                </li>
              </ul>
              <p>
                If we add another tool in the future, we will update this section before using it. We do not sell data.
              </p>
              <div className="prv-routeList">
                <p>The enquiry&apos;s journey from submission to response:</p>
                <div className="prv-routeSteps">
                  <span>Form on ionie.io</span>
                  <span aria-hidden="true">-&gt;</span>
                  <span>Cloudflare, Inc., United States</span>
                  <span aria-hidden="true">-&gt;</span>
                  <span>Brevo SAS, France</span>
                  <span aria-hidden="true">-&gt;</span>
                  <span>Response by email</span>
                </div>
              </div>
            </section>

            <section id="rok" className="prv-section" aria-labelledby="h-rok">
              <h2 id="h-rok">How long we keep your data</h2>
              <p>
                If the enquiry does not lead to work together, we keep the form data for 12 months after our last contact and then delete it.
              </p>
              <p>
                If we work together, we keep the data needed to perform the contract and defend claims arising from it for the duration of that relationship, and accounting records such as invoices for the period required by the Croatian Accounting Act.
              </p>
            </section>

            <section id="prava" className="prv-section" aria-labelledby="h-prava">
              <h2 id="h-prava">Your rights</h2>
              <p>
                Subject to the legal basis and circumstances, Articles 15 to 22 GDPR give you the right:
              </p>
              <ul>
                <li>to access your personal data, Article 15;</li>
                <li>to rectification, Article 16;</li>
                <li>to erasure, Article 17;</li>
                <li>to restriction of processing, Article 18;</li>
                <li>to data portability, where applicable, Article 20;</li>
                <li>to object to processing based on legitimate interests, Article 21;</li>
                <li>
                  not to be subject to a decision based solely on automated processing, including profiling, in the cases covered by Article 22.
                </li>
              </ul>
              <p>
                The enquiry is not based on consent, so withdrawing consent does not apply. You can request erasure or object, within the limits of Articles 17 and 21 GDPR.
              </p>
              <p>
                You can send a request through the form on the{" "}
                <a className="link" href={CONTACT_HREF}>
                  Contact page
                </a>
                . We respond within the time limits in Article 12 GDPR. These rights are not absolute in every case.
              </p>
            </section>

            <section id="prituzba" className="prv-section" aria-labelledby="h-prituzba">
              <h2 id="h-prituzba">Right to complain</h2>
              <p>
                You have the right to lodge a complaint or request a finding that your rights have been infringed with the Croatian Personal Data Protection Agency, AZOP, at{" "}
                <a className="link" href="https://azop.hr/" rel="noopener">
                  azop.hr
                </a>
                .
              </p>
            </section>

            <section id="automatizirano" className="prv-section" aria-labelledby="h-automatizirano">
              <h2 id="h-automatizirano">Automated decision making</h2>
              <p>
                We do not use this form to make decisions based solely on automated processing, including profiling, that produce legal or similarly significant effects within the meaning of Article 22 GDPR.
              </p>
            </section>

            <section id="kolacici" className="prv-section" aria-labelledby="h-kolacici">
              <h2 id="h-kolacici">Cookies</h2>
              <p>
                We do not set non-essential cookies when the website loads and do not load third-party scripts before you interact with it.
              </p>
              <p>
                If we later add an analytics or marketing tool, we will first provide equally prominent Accept and Reject choices and update this section. The tool will not load before you consent.
              </p>
            </section>

            <section id="pruzatelj" className="prv-provider" aria-labelledby="h-pruzatelj">
              <h2 id="h-pruzatelj">Service provider details</h2>
              <p>
                Data controller details will be published before the website launches.
              </p>
              <p>
                For service enquiries and to exercise your personal data rights, use the form on the Contact page.
              </p>
              <div className="prv-providerActions">
                <a className="btn" href={CALL_HREF} target="_blank" rel="noopener">
                  <span className="dot dot--live" aria-hidden="true" />
                  Book a call
                </a>
                <a className="btn btn--line" href={CONTACT_HREF}>
                  Get in touch
                </a>
              </div>
            </section>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
