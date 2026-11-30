import { DesignScripts } from "@/components/design-scripts";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { pageMetadata } from "@/config/seo";
import "@/styles/design/privatnost.css";

export const metadata = pageMetadata("/privatnost", "en");

export default function PrivatnostPage() {
  return (
    <>
      <SiteHeader locale="en" current="/en/privatnost"></SiteHeader>
      <main id="sadrzaj" className="board p-board">
        {" "}
        <aside className="tile is-signal p-rail" data-reveal="0">
          {" "}
          <div className="p-rail-top">
            {" "}
            <h1 className="p-title">Privacy notice</h1>{" "}
            <p className="t-body p-intro">
              How we process the data you send through the form on the Contact
              page.
            </p>{" "}
            <a className="btn" href="/en/kontakt">
              Get in touch<span aria-hidden="true">→</span>
            </a>{" "}
          </div>{" "}
          <nav className="p-index" aria-label="Notice contents">
            {" "}
            <span className="p-pill" aria-hidden="true"></span>{" "}
            <a href="#voditelj">Data controller</a>{" "}
            <a href="#podaci">What data and why</a>{" "}
            <a href="#osnova">Legal basis</a>{" "}
            <a href="#primatelji">Who receives data</a>{" "}
            <a href="#rok">Retention</a> <a href="#prava">Your rights</a>{" "}
            <a href="#prituzba">Complaints</a>{" "}
            <a href="#automatizirano">Automated decision making</a>{" "}
            <a href="#kolacici">Cookies</a>{" "}
            <a href="#pruzatelj">Service provider details</a>{" "}
          </nav>{" "}
        </aside>{" "}
        <article className="tile p-text" data-reveal="1">
          {" "}
          <p className="t-lead">
            This notice explains how we process the personal data you submit
            through the form on ionie.io, using the Name, Email, and Message
            fields. It is not a legal basis for processing and is not consent.
            It does not apply to the product at app.ionie.io, which is a
            separate service.
          </p>{" "}
          <div className="p-cols">
            {" "}
            <section id="voditelj" data-reveal="1" aria-labelledby="h-voditelj">
              {" "}
              <h2 id="h-voditelj" className="t-h3">
                Data controller
              </h2>{" "}
              <p className="t-body">
                {"The data controller is the service provider listed under "}
                <a href="#pruzatelj">Service provider details</a>.
              </p>{" "}
              <p className="t-body">
                {"To exercise the rights in this notice, use the form on the "}
                <a href="/en/kontakt">Contact page</a>. No data protection
                officer has been appointed.
              </p>{" "}
            </section>{" "}
            <section id="podaci" data-reveal="2" aria-labelledby="h-podaci">
              {" "}
              <h2 id="h-podaci" className="t-h3">
                What data we collect and why
              </h2>{" "}
              <p className="t-body">
                Through the form we receive your name, email address, and
                message, plus the technical data needed to receive and send it,
                such as the submission time. We use this data only to respond to
                your enquiry and, if both parties wish, to prepare a contract
                for website, video, social media, or advertising work, or for
                ongoing care after launch. We do not use it for newsletters or
                advertising, or share it with third parties for marketing
                purposes.
              </p>{" "}
              <p className="t-body">
                We do not ask for special categories of data under Article 9
                GDPR. Please do not include them in your message.
              </p>{" "}
              <p className="t-body">
                You are not legally required to provide this data. Without your
                name and email address, we cannot respond to your enquiry.
              </p>{" "}
            </section>{" "}
            <section id="osnova" data-reveal="3" aria-labelledby="h-osnova">
              {" "}
              <h2 id="h-osnova" className="t-h3">
                Legal basis
              </h2>{" "}
              <ul className="t-body">
                {" "}
                <li>
                  Responding to your enquiry and steps towards a possible
                  contract: Article 6(1)(b) of Regulation (EU) 2016/679 (GDPR),
                  taking steps at your request before entering into a contract.
                </li>{" "}
                <li>
                  A short record of our correspondence, form security, and any
                  defence of legal claims: Article 6(1)(f) GDPR (legitimate
                  interests). Our interest is in handling enquiries properly and
                  being able to show what was agreed. You have the right to
                  object under Article 21 GDPR.
                </li>{" "}
              </ul>{" "}
              <p className="t-body">
                The checkbox below the form confirms that you have read this
                notice. It does not give consent. This form does not offer a
                newsletter, and a newsletter subscription is not tied to
                submitting an enquiry.
              </p>{" "}
            </section>{" "}
            <section
              id="primatelji"
              data-reveal="4"
              aria-labelledby="h-primatelji"
            >
              {" "}
              <h2 id="h-primatelji" className="t-h3">
                Who receives your data and where it is processed
              </h2>{" "}
              <p className="t-body">
                The data controller can see the data. If an enquiry becomes paid
                work, the controller&apos;s accountant may see the data needed
                for invoicing.
              </p>{" "}
              <p className="t-body">
                The form is received on a website hosted by Vercel, and enquiry
                notifications are sent by transactional email through Brevo. The
                processors are:
              </p>{" "}
              <ul className="t-body">
                {" "}
                <li>
                  <strong>Vercel Inc.</strong>
                  {
                    ", United States, for website hosting and server-side form processing. Under Vercel's data processing terms, data may be processed in the United States and wherever Vercel or its subprocessors carry out processing. Vercel Inc. appears on the official participant list for the "
                  }
                  <a
                    href="https://www.dataprivacyframework.gov/participant/6847"
                    rel="noopener"
                  >
                    EU-US Data Privacy Framework
                  </a>
                  .
                </li>{" "}
                <li>
                  <strong>Brevo SAS</strong>, Paris, France, for transactional
                  email. The infrastructure required for the service is located
                  in France and Belgium. For its content delivery network,
                  support, and dashboards, Brevo uses subprocessors based in the
                  United States, under standard contractual clauses and, where
                  applicable, the EU-US Data Privacy Framework.
                </li>{" "}
              </ul>{" "}
              <p className="t-body">
                If we add another tool in the future, we will update this
                section before using it. We do not sell data.
              </p>{" "}
            </section>{" "}
            <section id="rok" data-reveal="5" aria-labelledby="h-rok">
              {" "}
              <h2 id="h-rok" className="t-h3">
                How long we keep your data
              </h2>{" "}
              <p className="t-body">
                If the enquiry does not lead to work together, we keep the form
                data for 12 months after our last contact and then delete it.
              </p>{" "}
              <p className="t-body">
                If we work together, we keep the data needed to perform the
                contract and defend claims arising from it for the duration of
                that relationship, and accounting records such as invoices for
                the period required by the Croatian Accounting Act.
              </p>{" "}
            </section>{" "}
            <section id="prava" data-reveal="6" aria-labelledby="h-prava">
              {" "}
              <h2 id="h-prava" className="t-h3">
                Your rights
              </h2>{" "}
              <p className="t-body">
                Subject to the legal basis and circumstances, Articles 15 to 22
                GDPR give you the right:
              </p>{" "}
              <ul className="t-body">
                {" "}
                <li>to access your personal data, Article 15;</li>{" "}
                <li>to rectification, Article 16;</li>{" "}
                <li>to erasure, Article 17;</li>{" "}
                <li>to restriction of processing, Article 18;</li>{" "}
                <li>to data portability, where applicable, Article 20;</li>{" "}
                <li>
                  to object to processing based on legitimate interests, Article
                  21;
                </li>{" "}
                <li>
                  not to be subject to a decision based solely on automated
                  processing, including profiling, in the cases covered by
                  Article 22.
                </li>{" "}
              </ul>{" "}
              <p className="t-body">
                The enquiry is not based on consent, so withdrawing consent does
                not apply. You can request erasure or object, within the limits
                of Articles 17 and 21 GDPR.
              </p>{" "}
              <p className="t-body">
                {"You can send a request through the form on the "}
                <a href="/en/kontakt">Contact page</a>. We respond within the
                time limits in Article 12 GDPR. These rights are not absolute in
                every case.
              </p>{" "}
            </section>{" "}
            <section id="prituzba" data-reveal="7" aria-labelledby="h-prituzba">
              {" "}
              <h2 id="h-prituzba" className="t-h3">
                Right to complain
              </h2>{" "}
              <p className="t-body">
                {
                  "You have the right to lodge a complaint or request a finding that your rights have been infringed with the Croatian Personal Data Protection Agency, AZOP, at "
                }
                <a href="https://azop.hr/" rel="noopener">
                  azop.hr
                </a>
                .
              </p>{" "}
            </section>{" "}
            <section
              id="automatizirano"
              data-reveal="8"
              aria-labelledby="h-automatizirano"
            >
              {" "}
              <h2 id="h-automatizirano" className="t-h3">
                Automated decision making
              </h2>{" "}
              <p className="t-body">
                We do not use this form to make decisions based solely on
                automated processing, including profiling, that produce legal or
                similarly significant effects within the meaning of Article 22
                GDPR.
              </p>{" "}
            </section>{" "}
            <section id="kolacici" data-reveal="8" aria-labelledby="h-kolacici">
              {" "}
              <h2 id="h-kolacici" className="t-h3">
                Cookies
              </h2>{" "}
              <p className="t-body">
                We do not set non-essential cookies when the website loads and
                do not load third-party scripts before you interact with it.
              </p>{" "}
              <p className="t-body">
                If we later add an analytics or marketing tool, we will first
                provide equally prominent Accept and Reject choices and update
                this section. The tool will not load before you consent.
              </p>{" "}
            </section>{" "}
          </div>{" "}
        </article>{" "}
        <figure className="tile is-line p-fig" data-reveal="1">
          {" "}
          <figcaption className="t-body">
            Three form fields. We collect nothing else.
          </figcaption>{" "}
          <div className="p-ui p-ui-form" data-ui="" aria-hidden="true">
            {" "}
            <span className="p-ui-label">Name</span>
            <span className="p-ui-input">
              <span className="p-ui-ph">Your name</span>
            </span>{" "}
            <span className="p-ui-label">Email</span>
            <span className="p-ui-input">
              <span className="p-ui-ph">Your email</span>
            </span>{" "}
            <span className="p-ui-label">Message</span>
            <span className="p-ui-input p-ui-area">
              <span className="p-ui-ph">What you need</span>
            </span>{" "}
          </div>{" "}
        </figure>{" "}
        <figure className="tile is-signal p-fig" data-reveal="2">
          {" "}
          <figcaption className="t-body">
            The checkbox below the form is unticked. It confirms that you have
            read the notice, not that you consent.
          </figcaption>{" "}
          <div className="p-ui p-ui-consent" data-ui="" aria-hidden="true">
            {" "}
            <span className="p-ui-row">
              <span className="p-ui-box">
                <svg viewBox="0 0 20 20" width="18" height="18">
                  <path
                    className="p-ui-tick"
                    d="M4.5 10.5l3.4 3.4 7.6-8"
                    pathLength="1"
                  ></path>
                </svg>
              </span>
              <span>Confirm you&apos;ve read the Privacy notice.</span>
            </span>{" "}
            <span className="p-ui-btn">Get in touch →</span>{" "}
          </div>{" "}
        </figure>{" "}
        <figure className="tile is-ink p-fig" data-reveal="3">
          {" "}
          <figcaption className="t-body">
            The enquiry&apos;s journey from submission to response.
          </figcaption>{" "}
          <div className="p-ui p-ui-route" data-ui="" aria-hidden="true">
            {" "}
            <span className="p-ui-step">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <circle
                  className="p-r"
                  cx="12"
                  cy="12"
                  r="9"
                  pathLength="100"
                ></circle>
                <path
                  className="p-c"
                  d="M7.8 12.3l2.8 2.8 5.6-6"
                  pathLength="1"
                ></path>
              </svg>
              <span>Form on ionie.io</span>
            </span>{" "}
            <span className="p-ui-step">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <circle
                  className="p-r"
                  cx="12"
                  cy="12"
                  r="9"
                  pathLength="100"
                ></circle>
                <path
                  className="p-c"
                  d="M7.8 12.3l2.8 2.8 5.6-6"
                  pathLength="1"
                ></path>
              </svg>
              <span>Vercel Inc., United States</span>
            </span>{" "}
            <span className="p-ui-step">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <circle
                  className="p-r"
                  cx="12"
                  cy="12"
                  r="9"
                  pathLength="100"
                ></circle>
                <path
                  className="p-c"
                  d="M7.8 12.3l2.8 2.8 5.6-6"
                  pathLength="1"
                ></path>
              </svg>
              <span>Brevo SAS, France</span>
            </span>{" "}
            <span className="p-ui-step">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <circle
                  className="p-r"
                  cx="12"
                  cy="12"
                  r="9"
                  pathLength="100"
                ></circle>
                <path
                  className="p-c"
                  d="M7.8 12.3l2.8 2.8 5.6-6"
                  pathLength="1"
                ></path>
              </svg>
              <span>Response by email</span>
            </span>{" "}
          </div>{" "}
        </figure>{" "}
        <figure className="tile is-tint p-fig" data-reveal="4">
          {" "}
          <figcaption className="t-body">
            Retention period for an enquiry that does not lead to work together.
          </figcaption>{" "}
          <div className="p-ui p-ui-time" data-ui="" aria-hidden="true">
            {" "}
            <span className="p-ui-big">12 months</span>{" "}
            <span className="p-ui-bar">
              <span className="p-ui-fill"></span>
            </span>{" "}
            <span className="p-ui-ends">
              <span>Last contact</span>
              <span>Deletion</span>
            </span>{" "}
          </div>{" "}
        </figure>{" "}
        <section
          id="pruzatelj"
          className="tile is-tint p-provider"
          aria-labelledby="h-pruzatelj"
          data-reveal="2"
        >
          {" "}
          <h2 id="h-pruzatelj" className="t-h">
            Service provider details
          </h2>{" "}
          <p className="t-body">
            Data controller details will be published before the website
            launches.
          </p>{" "}
          <p className="t-body">
            For service enquiries and to exercise your personal data rights, use
            the form on the Contact page.
          </p>{" "}
          <a className="btn" href="/en/kontakt">
            Get in touch<span aria-hidden="true">→</span>
          </a>{" "}
        </section>{" "}
      </main>
      <SiteFooter locale="en"></SiteFooter>
      <DesignScripts src={["/assets/motion.js", "/assets/v2.js"]} />
      <DesignScripts src="/privatnost/privatnost.js" />
    </>
  );
}
