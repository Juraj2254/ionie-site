# ionie.io C7 HR to EN copy deck

Status: English release copy for the six public routes and the noindex article template. The Croatian text is the current source of truth. No claim, proof point, client, price, article, or legal detail has been added.

## Scope and conventions

- Sources reviewed: all seven route files under `src/app/(hr)/`, shared header, footer and navigation, `src/config/seo.ts`, `src/lib/contact.ts`, `src/app/api/kontakt/route.ts`, `public/assets/form.js`, `public/assets/v2.js`, `public/assets/motion.js`, `public/kontakt/kontakt.js`, `public/reference/reference.js`, `public/privatnost/privatnost.js`, and `scripts/og/og.html`. JSX text and attributes were extracted through the TypeScript AST so no long-line copy is omitted.
- `/en`, `/en/usluge`, `/en/reference`, `/en/kontakt`, `/en/privatnost`, `/en/blog`, and `/en/blog/predlozak` are the target routes. Existing Croatian path segments remain in the URLs.
- Keys are stable implementation IDs. Repeated interface copy uses the same English wording everywhere.
- Empty alt attributes remain empty because those images are decorative. Arrows, counters, and the FAQ open and close glyphs are nonverbal design symbols and remain unchanged.
- `public/assets/motion.js`, `public/reference/reference.js`, and `public/privatnost/privatnost.js` contain no visitor-facing language. In `public/assets/v2.js`, the reel live region combines the current number, total, and translated frame tag, for example `1 / 3: Enquiry`; rolling counters remain numeric.
- Internal Brevo inbox strings in `src/lib/brevo.ts` are intentionally excluded. They are not site copy.
- No em dashes or en dashes occur in the English copy. No hero subtitle, teardown, result guarantee, price, or unpublished article has been introduced.

## Shared header, navigation, and footer

These strings occur on every route, including the article template.

| Key | HR source | EN release copy |
| --- | --- | --- |
| `shared.skip` | Preskoči na sadržaj | Skip to content |
| `shared.logo.home.aria` | ionie, početna | ionie, home |
| `shared.nav.main.aria` | Glavna | Main navigation |
| `shared.nav.menu.button.aria` | Izbornik | Menu |
| `shared.nav.menu.panel.aria` | Izbornik | Menu |
| `shared.language.switch.visible` | EN, new locale control | HR |
| `shared.language.switch.aria` | Engleska verzija, new locale control | Croatian version |
| `shared.nav.services` | Usluge | Services |
| `shared.nav.reference` | Reference | Work |
| `shared.nav.contact` | Kontakt | Contact |
| `shared.nav.privacy` | Privatnost | Privacy |
| `shared.nav.provider` | Podaci o pružatelju | Service provider details |
| `shared.cta.primary` | Javite se | Get in touch |
| `shared.cta.secondary` | Dogovorite poziv | Book a call |
| `shared.footer.pages.aria` | Stranice | Pages |
| `shared.footer.legal.aria` | Pravno | Legal |
| `shared.footer.logo.alt` | ionie | ionie |
| `shared.html.lang` | hr | en |

## Home `/` to `/en`

### Visible body, controls, ARIA, alts, and JavaScript data

| Key | HR source | EN release copy |
| --- | --- | --- |
| `home.hero.h1` | Prodajni prostor, online. | The sales floor, online. |
| `home.hero.speed` | Brzo, uz AI, dovršeno rukom. | Fast, with AI, finished by hand. |
| `home.hero.cta.primary` | Javite se | Get in touch |
| `home.hero.cta.secondary` | Dogovorite poziv | Book a call |
| `home.reel.roledescription` | traka | carousel |
| `home.reel.aria` | Upit, isporuka u 7 dana i vlasništvo | Enquiry, delivery in 7 days, and ownership |
| `home.reel.enquiry.alt` | Ruka drži telefon na stolu, zaslon je zamućen. | A hand holding a phone on a desk, with the screen blurred. |
| `home.reel.enquiry.text` | Stranica može primiti upit. | Your website can take enquiries. |
| `home.reel.enquiry.tag` | Upit | Enquiry |
| `home.reel.delivery.text` | u 7 dana | in 7 days |
| `home.reel.delivery.tag` | Isporuka | Delivery |
| `home.reel.ownership.alt` | Ključ s oznakom na papiru. | A key with a tag on a sheet of paper. |
| `home.reel.ownership.text` | Stranica i domena ostaju vaše. | The website and domain remain yours. |
| `home.reel.ownership.tag` | Vlasništvo | Ownership |
| `home.reel.previous.aria` | Prethodni okvir | Previous frame |
| `home.reel.previous.symbol` | ← | ← |
| `home.reel.next.aria` | Sljedeći okvir | Next frame |
| `home.reel.next.symbol` | → | → |
| `home.reel.instructions` | Povucite traku ili koristite strelice. | Drag the carousel or use the arrows. |
| `home.problem.aria` | Problem | Problem |
| `home.problem.lead` | Vaša stranica | Your website |
| `home.problem.roll.data-words` | predstavlja tvrtku.\|ne vodi do upita.\|godinama stoji ista. | represents your company.\|does not lead to enquiries.\|has stayed the same for years. |
| `home.problem.roll.initial` | predstavlja tvrtku. | represents your company. |
| `home.problem.roll.next.aria` | Sljedeći završetak | Next ending |
| `home.problem.roll.count` | 1 / 3 | 1 / 3 |
| `home.problem.solution.alt` | Empty decorative alt | Empty decorative alt |
| `home.problem.solution.text` | Mi je pretvaramo u prodajni prostor: stranicu koja posjetitelja vodi do upita. | We turn it into a sales floor: a website that guides visitors towards an enquiry. |
| `home.packages.heading` | Dva paketa, dva dodatka. | Two packages, two add-ons. |
| `home.packages.aria` | Paketi i dodaci | Packages and add-ons |
| `home.packages.tab.web` | Web | Web |
| `home.packages.tab.full` | Cijeli put | Full package |
| `home.packages.tab.care` | Mjesečna briga | Monthly care |
| `home.packages.tab.filming` | Snimanje na terenu | On-site filming |
| `home.web.heading` | Web | Web |
| `home.web.text` | Stranica koja prima upit, prilagođena telefonu. Isporuka u 7 dana. | A website that can take enquiries, designed for phones. Delivery in 7 days. |
| `home.full.heading` | Cijeli put | Full package |
| `home.full.text` | Uz stranicu radimo video, mreže i oglase koji vode do upita. | Alongside the website, we make video, social media content, and ads that lead to enquiries. |
| `home.care.heading` | Mjesečna briga | Monthly care |
| `home.care.text` | Manje izmjene i popravci svaki mjesec, bez novog projekta. | Minor changes and fixes every month, without starting a new project. |
| `home.filming.heading` | Snimanje na terenu | On-site filming |
| `home.filming.text` | Video radimo od vašeg materijala. Ako treba snimanje na terenu, dolazimo k vama. | We make videos from your footage. If you need filming on site, we come to you. |
| `home.packages.image.alt` | Empty decorative alt | Empty decorative alt |
| `home.packages.more` | Sve o paketima | All about our packages |
| `home.work.heading` | Radovi na koje smo ponosni | Projects we are proud of |
| `home.work.aktivnatura.name` | pd-aktivnatura.hr | pd-aktivnatura.hr |
| `home.work.aktivnatura.symbol` | → | → |
| `home.work.aktivnatura.desktop.alt` | Naslovnica stranice pd-aktivnatura.hr na računalu | The pd-aktivnatura.hr homepage on a desktop computer |
| `home.work.aktivnatura.phone.alt` | Naslovnica stranice pd-aktivnatura.hr na mobitelu | The pd-aktivnatura.hr homepage on a mobile phone |
| `home.work.odvis.name` | odvis.hr | odvis.hr |
| `home.work.odvis.symbol` | → | → |
| `home.work.odvis.desktop.alt` | Naslovnica stranice odvis.hr na računalu | The odvis.hr homepage on a desktop computer |
| `home.work.odvis.phone.alt` | Naslovnica stranice odvis.hr na mobitelu | The odvis.hr homepage on a mobile phone |
| `home.contact.heading` | Napišite što trebate. | Tell us what you need. |
| `home.contact.lead` | Odgovaramo e-mailom. | We reply by email. |
| `home.contact.cta.secondary` | Dogovorite poziv | Book a call |
| `home.contact.image.alt` | Empty decorative alt | Empty decorative alt |
| `home.form.name` | Ime | Name |
| `home.form.email` | E-mail | Email |
| `home.form.message` | Poruka | Message |
| `home.form.honeypot` | Web | Web |
| `home.form.legal` | Podatke iz obrasca (ime, e-mail i poruku) koristimo samo da odgovorimo na vaš upit, na temelju poduzimanja koraka na vaš zahtjev prije mogućeg ugovora. Newsletter ne šaljemo i pretplatu ovim obrascem ne sklapamo. | We use your name, email and message only to respond to your enquiry and take steps at your request before a possible contract. We do not send newsletters or create subscriptions through this form. |
| `home.form.consent.prefix` | Pročitao/la sam | Confirm you've read the |
| `home.form.consent.link` | Obavijest o privatnosti | Privacy notice |
| `home.form.consent.end` | . | . |
| `home.form.submit` | Javite se | Get in touch |
| `home.form.submit.symbol` | → | → |

The home enquiry form uses the shared validation, sending, success, and error strings in the form section below.

## Services `/usluge` to `/en/usluge`

| Key | HR source | EN release copy |
| --- | --- | --- |
| `services.hero.h1` | Brže do novih klijenata. | Get new clients faster. |
| `services.hero.lead` | Biramo ono što vašem poslu treba i objavljujemo brzo. Web je gotov u 7 dana. | We choose what your business needs and launch quickly. Web is delivered in 7 days. |
| `services.hero.cta.primary` | Javite se | Get in touch |
| `services.hero.cta.secondary` | Dogovorite poziv | Book a call |
| `services.hero.image.alt` | Empty decorative alt | Empty decorative alt |
| `services.packages.heading` | Paketi | Packages |
| `services.packages.tabs.aria` | Paketi | Packages |
| `services.packages.tab.web` | Web | Web |
| `services.packages.tab.full` | Cijeli put | Full package |
| `services.web.heading` | Web | Web |
| `services.web.text` | Stranica prilagođena telefonu, s obrascem za upit. Domenu i hosting postavljamo mi. Isporuka u 7 dana. | A phone-friendly website with an enquiry form. We set up your domain and hosting. Delivery in 7 days. |
| `services.full.heading` | Cijeli put | Full package |
| `services.full.pills.aria` | Što ulazi u Cijeli put | What is included in Full package |
| `services.full.pill.website` | Stranica | Website |
| `services.full.pill.video` | Video | Video |
| `services.full.pill.social` | Mreže | Social media |
| `services.full.pill.ads` | Oglasi | Ads |
| `services.full.website.text` | Prilagođena telefonu, s obrascem za upit. | Phone-friendly, with an enquiry form. |
| `services.full.video.text` | Od vašeg materijala, za stranicu, mreže i oglase. | Made from your footage, for your website, social media, and ads. |
| `services.full.video.alt` | Kamera i gimbal na terenu. | A camera and gimbal on location. |
| `services.full.social.text` | Pokrećemo profile i prve objave. | We set up profiles and the first posts. |
| `services.full.ads.text` | Postavljamo oglase na Googleu ili Meti. Trošak oglasa snosite vi. | We set up ads on Google or Meta. You cover the ad spend. |
| `services.full.ads.alt` | Prijenosno računalo s apstraktnim blokovima boja na zaslonu. | A laptop with abstract blocks of colour on its screen. |
| `services.full.summary` | Video, mreže i oglasi vode na stranicu, a stranica do upita. | Video, social media, and ads lead to the website, and the website leads to enquiries. |
| `services.addons.heading` | Dodaci | Add-ons |
| `services.care.image.alt` | Empty decorative alt | Empty decorative alt |
| `services.care.heading` | Mjesečna briga | Monthly care |
| `services.care.text` | Manje izmjene i popravci svaki mjesec, bez novog projekta. | Minor changes and fixes every month, without starting a new project. |
| `services.filming.image.alt` | Empty decorative alt | Empty decorative alt |
| `services.filming.heading` | Snimanje na terenu | On-site filming |
| `services.filming.text` | Video radimo od vašeg materijala. Ako treba snimanje na terenu, dolazimo k vama. | We make videos from your footage. If you need filming on site, we come to you. |
| `services.ownership` | Stranica i domena ostaju vaše. | The website and domain remain yours. |
| `services.faq.heading` | Pitanja prije prve poruke | Questions before your first message |
| `services.faq.price.question` | Koliko košta? | How much does it cost? |
| `services.faq.price.answer` | Cijenu dobivate u ponudi, nakon poruke ili kratkog poziva. | You receive the price in a quote after a message or a short call. |
| `services.faq.ownership.question` | Čija je stranica nakon objave? | Who owns the website after launch? |
| `services.faq.ownership.answer` | Vaša. Stranica, domena i sadržaj ostaju vaši. | You do. The website, domain, and content remain yours. |
| `services.faq.changes.question` | Što ako kasnije trebate izmjene? | What if you need changes later? |
| `services.faq.changes.answer` | Za manje izmjene postoji Mjesečna briga. Veće izmjene dogovaramo posebno. | Monthly care covers minor changes. We arrange larger changes separately. |
| `services.close.heading` | Napišite što trebate. | Tell us what you need. |
| `services.close.cta.primary` | Javite se | Get in touch |
| `services.close.cta.secondary` | Dogovorite poziv | Book a call |

## Work `/reference` to `/en/reference`

| Key | HR source | EN release copy |
| --- | --- | --- |
| `work.hero.h1` | Novi klijenti, brže. | New clients, faster. |
| `work.hero.lead` | Izdvojili smo radove na koje smo ponosni. | Here are some projects we are proud of. |
| `work.hero.cta.primary` | Javite se | Get in touch |
| `work.hero.image.alt` | Empty decorative alt | Empty decorative alt |
| `work.section.aria` | Reference | Work |
| `work.view.aria` | Prikaz | View |
| `work.view.desktop` | Računalo | Desktop |
| `work.view.phone` | Mobitel | Mobile |
| `work.aktivnatura.desktop.alt` | Stranica pd-aktivnatura.hr na računalu | The pd-aktivnatura.hr website on a desktop computer |
| `work.aktivnatura.phone.alt` | Stranica pd-aktivnatura.hr na mobitelu | The pd-aktivnatura.hr website on a mobile phone |
| `work.aktivnatura.name` | pd-aktivnatura.hr | pd-aktivnatura.hr |
| `work.aktivnatura.link` | Otvorite stranicu | Visit website |
| `work.odvis.desktop.alt` | Stranica odvis.hr na računalu | The odvis.hr website on a desktop computer |
| `work.odvis.phone.alt` | Stranica odvis.hr na mobitelu | The odvis.hr website on a mobile phone |
| `work.odvis.official-title` | Odvjetnički ured Vešligaj i Sliepčević | Odvjetnički ured Vešligaj i Sliepčević |
| `work.odvis.domain` | odvis.hr | odvis.hr |
| `work.odvis.link` | Otvorite stranicu | Visit website |

The official client title stays exactly as registered. It appears nowhere in the English copy except on `/en/reference`.

## Contact `/kontakt` to `/en/kontakt`

| Key | HR source | EN release copy |
| --- | --- | --- |
| `contact.hero.h1` | Počnimo s porukom. | Start with a message. |
| `contact.hero.lead` | Prvi korak do novih klijenata je jedna poruka. Odgovaramo e-mailom. | The first step towards new clients is one message. We reply by email. |
| `contact.hero.cta.primary` | Javite se | Get in touch |
| `contact.hero.cta.secondary` | Dogovorite poziv | Book a call |
| `contact.hero.image.alt` | Radni stol s bilježnicom, telefonom i šalicom. | A desk with a notebook, phone, and cup. |
| `contact.form.section.aria` | Obrazac | Enquiry form |
| `contact.picker.legend` | Što trebate? | What do you need? |
| `contact.picker.web.data-fill` | Zanima nas paket Web. | We are interested in the Web package. |
| `contact.picker.web.label` | Web | Web |
| `contact.picker.full.data-fill` | Zanima nas Cijeli put. | We are interested in the Full package. |
| `contact.picker.full.label` | Cijeli put | Full package |
| `contact.picker.care.data-fill` | Zanima nas Mjesečna briga. | We are interested in Monthly care. |
| `contact.picker.care.label` | Mjesečna briga | Monthly care |
| `contact.picker.other.data-fill` | Trebamo savjet. | We need advice. |
| `contact.picker.other.label` | Nešto drugo | Something else |
| `contact.form.name` | Ime | Name |
| `contact.form.email` | E-mail | Email |
| `contact.form.message` | Poruka | Message |
| `contact.form.honeypot` | Web | Web |
| `contact.form.legal` | Podatke iz obrasca (ime, e-mail i poruku) koristimo samo da odgovorimo na vaš upit, na temelju poduzimanja koraka na vaš zahtjev prije mogućeg ugovora. Newsletter ne šaljemo i pretplatu ovim obrascem ne sklapamo. | We use your name, email and message only to respond to your enquiry and take steps at your request before a possible contract. We do not send newsletters or create subscriptions through this form. |
| `contact.form.consent.prefix` | Pročitao/la sam | Confirm you've read the |
| `contact.form.consent.link` | Obavijest o privatnosti | Privacy notice |
| `contact.form.consent.end` | . | . |
| `contact.form.submit` | Javite se | Get in touch |
| `contact.form.submit.symbol` | → | → |

## Shared form client validation, server messages, and status

The same English strings must be used in `public/assets/form.js` and `src/lib/contact.ts` where applicable. This keeps client validation and server field errors identical. The additional button labels come from `public/kontakt/kontakt.js`.

| Key | HR source | EN release copy |
| --- | --- | --- |
| `form.validation.required` | Ovo polje je obvezno. | This field is required. |
| `form.validation.email` | Unesite e-mail s @ i domenom. | Enter an email address with @ and a domain. |
| `form.validation.consent` | Potvrdite da ste pročitali Obavijest o privatnosti. | Confirm that you have read the Privacy notice. |
| `form.status.send-error` | Upit nije poslan. Pokušajte ponovno. | Your enquiry was not sent. Please try again. |
| `form.status.sending` | Šaljemo… | Sending... |
| `form.status.success` | Hvala. Upit je poslan. Odgovorit ćemo e-mailom. | Thank you. Your enquiry has been sent. We will reply by email. |
| `form.button.idle` | Javite se | Get in touch |
| `form.button.success` | Poslano | Sent |
| `form.button.error` | Pokušajte ponovno | Try again |

Spam trapping still returns the normal success state. No separate visitor-facing spam message exists. API error codes and server console messages are technical values, not visitor-facing copy.

## Privacy `/privatnost` to `/en/privatnost`

This is a faithful plain-English legal notice. It is not marketing copy. GDPR article references, AZOP, Vercel, Brevo, standard contractual clauses, and the EU-US Data Privacy Framework retain their precise legal meaning.

### Introduction and notice index

| Key | HR source | EN release copy |
| --- | --- | --- |
| `privacy.hero.h1` | Obavijest o privatnosti | Privacy notice |
| `privacy.hero.intro` | Kako obrađujemo podatke koje pošaljete obrascem na stranici Kontakt. | How we process the data you send through the form on the Contact page. |
| `privacy.hero.cta` | Javite se | Get in touch |
| `privacy.index.aria` | Sadržaj obavijesti | Notice contents |
| `privacy.index.controller` | Voditelj obrade | Data controller |
| `privacy.index.data` | Koje podatke i zašto | What data and why |
| `privacy.index.basis` | Pravna osnova | Legal basis |
| `privacy.index.recipients` | Tko prima podatke | Who receives data |
| `privacy.index.retention` | Koliko dugo | Retention |
| `privacy.index.rights` | Vaša prava | Your rights |
| `privacy.index.complaint` | Pritužba | Complaints |
| `privacy.index.automated` | Automatizirano odlučivanje | Automated decision making |
| `privacy.index.cookies` | Kolačići | Cookies |
| `privacy.index.provider` | Podaci o pružatelju | Service provider details |
| `privacy.lead` | Ovo je informacija o obradi osobnih podataka koje pošaljete obrascem na ionie.io (polja Ime, E-mail i Poruka). Obavijest nije pravna osnova i nije privola. Ne odnosi se na proizvod na app.ionie.io; ta je usluga odvojena. | This notice explains how we process the personal data you submit through the form on ionie.io, using the Name, Email, and Message fields. It is not a legal basis for processing and is not consent. It does not apply to the product at app.ionie.io, which is a separate service. |

### Data controller

| Key | HR source | EN release copy |
| --- | --- | --- |
| `privacy.controller.heading` | Voditelj obrade | Data controller |
| `privacy.controller.body.before-link` | Voditelj obrade je pružatelj usluge naveden u odjeljku | The data controller is the service provider listed under |
| `privacy.controller.body.link` | Podaci o pružatelju | Service provider details |
| `privacy.controller.body.after-link` | . | . |
| `privacy.controller.rights.before-link` | Za ostvarivanje prava iz ove obavijesti koristite obrazac na stranici | To exercise the rights in this notice, use the form on the |
| `privacy.controller.rights.link` | Kontakt | Contact page |
| `privacy.controller.rights.after-link` | . Službenik za zaštitu podataka nije imenovan. | . No data protection officer has been appointed. |

### Data collected and purposes

| Key | HR source | EN release copy |
| --- | --- | --- |
| `privacy.data.heading` | Koje podatke prikupljamo i zašto | What data we collect and why |
| `privacy.data.collection` | Iz obrasca primamo ime, adresu e-pošte i poruku, te tehničke podatke nužne za zaprimanje i slanje (npr. vrijeme slanja). Koristimo ih samo da odgovorimo na upit i, ako obje strane to žele, da pripremimo ugovor o izradi stranice, videa, mreža ili oglasa, odnosno o brizi nakon objave. Ne koristimo ih za newsletter, oglašavanje ni predaju trećima u marketinške svrhe. | Through the form we receive your name, email address, and message, plus the technical data needed to receive and send it, such as the submission time. We use this data only to respond to your enquiry and, if both parties wish, to prepare a contract for website, video, social media, or advertising work, or for ongoing care after launch. We do not use it for newsletters or advertising, or share it with third parties for marketing purposes. |
| `privacy.data.special` | Posebne kategorije podataka (čl. 9. GDPR-a) ne tražimo; molimo da ih ne šaljete u poruci. | We do not ask for special categories of data under Article 9 GDPR. Please do not include them in your message. |
| `privacy.data.required` | Pružanje podataka nije zakonska obveza. Bez imena i adrese e-pošte ne možemo odgovoriti na upit. | You are not legally required to provide this data. Without your name and email address, we cannot respond to your enquiry. |

### Legal basis

| Key | HR source | EN release copy |
| --- | --- | --- |
| `privacy.basis.heading` | Pravna osnova | Legal basis |
| `privacy.basis.contract` | Odgovor na upit i koraci prema mogućem ugovoru: članak 6. stavak 1. točka (b) Uredbe (EU) 2016/679 (GDPR), poduzimanje koraka na vaš zahtjev prije sklapanja ugovora. | Responding to your enquiry and steps towards a possible contract: Article 6(1)(b) of Regulation (EU) 2016/679 (GDPR), taking steps at your request before entering into a contract. |
| `privacy.basis.legitimate` | Kratka evidencija razmjene, sigurnost obrasca i eventualna zaštita pravnih zahtjeva: članak 6. stavak 1. točka (f) GDPR-a (legitimni interes). Interes je odgovoriti uredno i moći pokazati što je dogovoreno. Imate pravo prigovora (čl. 21. GDPR-a). | A short record of our correspondence, form security, and any defence of legal claims: Article 6(1)(f) GDPR (legitimate interests). Our interest is in handling enquiries properly and being able to show what was agreed. You have the right to object under Article 21 GDPR. |
| `privacy.basis.checkbox` | Kućica ispod obrasca potvrđuje da ste pročitali ovu obavijest. Nije davanje privole. Newsletter se ovim obrascem ne nudi i ne veže uz slanje upita. | The checkbox below the form confirms that you have read this notice. It does not give consent. This form does not offer a newsletter, and a newsletter subscription is not tied to submitting an enquiry. |

### Recipients and processing locations

| Key | HR source | EN release copy |
| --- | --- | --- |
| `privacy.recipients.heading` | Tko prima podatke i gdje se obrađuju | Who receives your data and where it is processed |
| `privacy.recipients.controller` | Podatke vidi voditelj obrade. Ako upit preraste u plaćeni posao, podatke potrebne za račun može vidjeti knjigovođa voditelja. | The data controller can see the data. If an enquiry becomes paid work, the controller's accountant may see the data needed for invoicing. |
| `privacy.recipients.intro` | Obrazac se zaprima na stranici smještenoj na Vercelu, a obavijest o upitu šalje se transakcijskom e-poštom putem Breva. Izvršitelji obrade su: | The form is received on a website hosted by Vercel, and enquiry notifications are sent by transactional email through Brevo. The processors are: |
| `privacy.recipients.vercel.name` | Vercel Inc. | Vercel Inc. |
| `privacy.recipients.vercel.before-link` | , SAD (posluživanje stranice i poslužiteljski dio obrasca). Prema Vercelovim uvjetima obrade, podaci se mogu obrađivati u SAD-u i drugdje gdje Vercel ili njegovi podizvršitelji održavaju obradu. Vercel Inc. je na službenom popisu sudionika okvira | , United States, for website hosting and server-side form processing. Under Vercel's data processing terms, data may be processed in the United States and wherever Vercel or its subprocessors carry out processing. Vercel Inc. appears on the official participant list for the |
| `privacy.recipients.vercel.link` | EU-US Data Privacy Framework | EU-US Data Privacy Framework |
| `privacy.recipients.vercel.after-link` | . | . |
| `privacy.recipients.brevo.name` | Brevo SAS | Brevo SAS |
| `privacy.recipients.brevo.body` | , Pariz, Francuska (transakcijska e-pošta). Infrastruktura nužna za uslugu nalazi se u Francuskoj i Belgiji. Za mrežu za isporuku sadržaja, podršku i nadzorne ploče Brevo koristi podizvršitelje sa sjedištem u SAD-u, uz standardne ugovorne klauzule i, gdje se primjenjuje, EU-US Data Privacy Framework. | , Paris, France, for transactional email. The infrastructure required for the service is located in France and Belgium. For its content delivery network, support, and dashboards, Brevo uses subprocessors based in the United States, under standard contractual clauses and, where applicable, the EU-US Data Privacy Framework. |
| `privacy.recipients.future` | Ako se kasnije doda drugi alat, ovaj odjeljak mijenjamo prije njegove uporabe. Podatke ne prodajemo. | If we add another tool in the future, we will update this section before using it. We do not sell data. |

### Retention

| Key | HR source | EN release copy |
| --- | --- | --- |
| `privacy.retention.heading` | Koliko dugo čuvamo podatke | How long we keep your data |
| `privacy.retention.no-work` | Ako nakon upita ne dođe do suradnje, podatke iz obrasca čuvamo 12 mjeseci od zadnjeg kontakta, a zatim ih brišemo. | If the enquiry does not lead to work together, we keep the form data for 12 months after our last contact and then delete it. |
| `privacy.retention.work` | Ako suradnja krene, podatke potrebne za izvršenje i obranu ugovora čuvamo uz taj odnos, a knjigovodstvene isprave (npr. račune) onoliko koliko nalaže Zakon o računovodstvu. | If we work together, we keep the data needed to perform the contract and defend claims arising from it for the duration of that relationship, and accounting records such as invoices for the period required by the Croatian Accounting Act. |

### Rights

| Key | HR source | EN release copy |
| --- | --- | --- |
| `privacy.rights.heading` | Vaša prava | Your rights |
| `privacy.rights.intro` | U skladu s člancima 15. do 22. GDPR-a, ovisno o pravnoj osnovi i okolnostima, imate pravo: | Subject to the legal basis and circumstances, Articles 15 to 22 GDPR give you the right: |
| `privacy.rights.access` | na pristup osobnim podacima (čl. 15.); | to access your personal data, Article 15; |
| `privacy.rights.rectification` | na ispravak (čl. 16.); | to rectification, Article 16; |
| `privacy.rights.erasure` | na brisanje (čl. 17.); | to erasure, Article 17; |
| `privacy.rights.restriction` | na ograničenje obrade (čl. 18.); | to restriction of processing, Article 18; |
| `privacy.rights.portability` | na prenosivost podataka (čl. 20.), kad se primjenjuje; | to data portability, where applicable, Article 20; |
| `privacy.rights.object` | na prigovor obradi koja se temelji na legitimnom interesu (čl. 21.); | to object to processing based on legitimate interests, Article 21; |
| `privacy.rights.automated` | da ne budete predmetom odluke koja se temelji isključivo na automatiziranoj obradi, uključujući izradu profila, u slučajevima iz članka 22. | not to be subject to a decision based solely on automated processing, including profiling, in the cases covered by Article 22. |
| `privacy.rights.no-consent` | Upit se ne temelji na privoli, pa ga ne povlačite povlačenjem privole; možete zatražiti brisanje ili uložiti prigovor, u granicama čl. 17. i 21. GDPR-a. | The enquiry is not based on consent, so withdrawing consent does not apply. You can request erasure or object, within the limits of Articles 17 and 21 GDPR. |
| `privacy.rights.request.before-link` | Zahtjev možete poslati obrascem na stranici | You can send a request through the form on the |
| `privacy.rights.request.link` | Kontakt | Contact page |
| `privacy.rights.request.after-link` | . Odgovaramo u rokovima iz članka 12. GDPR-a. Prava nisu apsolutna u svakom slučaju. | . We respond within the time limits in Article 12 GDPR. These rights are not absolute in every case. |

### Complaints, automated decision making, and cookies

| Key | HR source | EN release copy |
| --- | --- | --- |
| `privacy.complaint.heading` | Pravo na pritužbu | Right to complain |
| `privacy.complaint.before-link` | Imate pravo podnijeti pritužbu, odnosno zahtjev za utvrđivanje povrede prava, AZOP, | You have the right to lodge a complaint or request a finding that your rights have been infringed with the Croatian Personal Data Protection Agency, AZOP, at |
| `privacy.complaint.link` | azop.hr | azop.hr |
| `privacy.complaint.after-link` | . | . |
| `privacy.automated.heading` | Automatizirano odlučivanje | Automated decision making |
| `privacy.automated.body` | Na temelju ovog obrasca ne donosimo odluke koje proizvode pravne ili jednako značajne učinke isključivo automatiziranom obradom, uključujući izradu profila, u smislu članka 22. GDPR-a. | We do not use this form to make decisions based solely on automated processing, including profiling, that produce legal or similarly significant effects within the meaning of Article 22 GDPR. |
| `privacy.cookies.heading` | Kolačići | Cookies |
| `privacy.cookies.current` | Pri učitavanju stranice ne postavljamo nenužne kolačiće i ne učitavamo skripte trećih strana prije vaše interakcije. | We do not set non-essential cookies when the website loads and do not load third-party scripts before you interact with it. |
| `privacy.cookies.future` | Ako se kasnije doda analitički ili marketinški alat, prije toga dodajemo izbor s jednako istaknutim «Prihvaćam» i «Odbijam» i mijenjamo ovaj odjeljak. Takav alat ne učitava se prije vaše privole. | If we later add an analytics or marketing tool, we will first provide equally prominent Accept and Reject choices and update this section. The tool will not load before you consent. |

### Notice figures

| Key | HR source | EN release copy |
| --- | --- | --- |
| `privacy.figure.fields.caption` | Tri polja obrasca. Drugo ne prikupljamo. | Three form fields. We collect nothing else. |
| `privacy.figure.fields.name` | Ime | Name |
| `privacy.figure.fields.name-placeholder` | Vaše ime | Your name |
| `privacy.figure.fields.email` | E-mail | Email |
| `privacy.figure.fields.email-placeholder` | Vaš e-mail | Your email |
| `privacy.figure.fields.message` | Poruka | Message |
| `privacy.figure.fields.message-placeholder` | Što trebate | What you need |
| `privacy.figure.consent.caption` | Kućica ispod obrasca je neoznačena. Potvrđuje čitanje, nije privola. | The checkbox below the form is unticked. It confirms that you have read the notice, not that you consent. |
| `privacy.figure.consent.label` | Pročitao/la sam Obavijest o privatnosti. | Confirm you've read the Privacy notice. |
| `privacy.figure.consent.button` | Javite se → | Get in touch → |
| `privacy.figure.flow.caption` | Put upita od slanja do odgovora. | The enquiry's journey from submission to response. |
| `privacy.figure.flow.form` | Obrazac na ionie.io | Form on ionie.io |
| `privacy.figure.flow.vercel` | Vercel Inc., SAD | Vercel Inc., United States |
| `privacy.figure.flow.brevo` | Brevo SAS, Francuska | Brevo SAS, France |
| `privacy.figure.flow.response` | Odgovor e-mailom | Response by email |
| `privacy.figure.retention.caption` | Rok čuvanja upita kad suradnje nema. | Retention period for an enquiry that does not lead to work together. |
| `privacy.figure.retention.period` | 12 mjeseci | 12 months |
| `privacy.figure.retention.last-contact` | Zadnji kontakt | Last contact |
| `privacy.figure.retention.deletion` | Brisanje | Deletion |

### Service provider details

| Key | HR source | EN release copy |
| --- | --- | --- |
| `privacy.provider.heading` | Podaci o pružatelju usluge | Service provider details |
| `privacy.provider.pending` | Podaci o voditelju obrade bit će objavljeni prije pokretanja stranice. | Data controller details will be published before the website launches. |
| `privacy.provider.contact` | Za upit o usluzi i za prava u vezi s osobnim podacima koristite obrazac na stranici Kontakt. | For service enquiries and to exercise your personal data rights, use the form on the Contact page. |
| `privacy.provider.cta` | Javite se | Get in touch |
| `privacy.provider.cta.symbol` | → | → |

## Blog `/blog` to `/en/blog`

| Key | HR source | EN release copy |
| --- | --- | --- |
| `blog.h1` | Blog | Blog |
| `blog.empty` | Trenutačno nema objava. | There are no posts yet. |

No article titles, excerpts, dates, authors, or links are to be added while the source collection is empty.

## Noindex article template `/blog/predlozak` to `/en/blog/predlozak`

| Key | HR source | EN release copy |
| --- | --- | --- |
| `blog-template.notice` | Ovo je predložak. Nije objava. | This is a template. It is not a published post. |
| `blog-template.title` | [PLACEHOLDER] Naslov | [PLACEHOLDER] Title |
| `blog-template.date` | [PLACEHOLDER] Datum | [PLACEHOLDER] Date |
| `blog-template.body` | [PLACEHOLDER] Tekst članka. | [PLACEHOLDER] Article body. |

The machine-readable placeholder date remains `1970-01-01`. The template remains out of the sitemap.

## Exact English metadata, Open Graph, and Twitter

For every public route, the document title is absolute. The canonical URL and `alternates.languages.en` use the EN URL shown below. `alternates.languages.hr` and `alternates.languages.x-default` use the corresponding HR URL because Croatian remains the default. Open Graph uses `type: website`, `siteName: ionie`, `locale: en_GB`, the same EN URL, title, and description. Twitter uses `card: summary_large_image` and the same title and description. Open Graph and Twitter both use the shared image and alt specified below.

| Route | HR title | Exact EN title | HR description | Exact EN description | Exact EN URL |
| --- | --- | --- | --- | --- | --- |
| `/en` | ionie: prodajni prostor, online | ionie: the sales floor, online | Radimo cijeli put do upita: stranicu, video, mreže i oglase. Napišite što trebate, odgovaramo e-mailom. | ionie is a web design studio for websites, video, social media, and ads. Tell us what you need and we will reply by email. | https://ionie.io/en |
| `/en/usluge` | Paketi Web i Cijeli put \| ionie | Web and Full package \| ionie | Brže do novih klijenata. Web je gotov u 7 dana, a Cijeli put dodaje video, mreže i oglase. Cijenu dobivate u ponudi. | Get new clients faster. Web is delivered in 7 days, and Full package adds video, social media, and ads. You receive the price in a quote. | https://ionie.io/en/usluge |
| `/en/reference` | Reference \| ionie | Work \| ionie | Novi klijenti, brže. Pogledajte radove na koje smo ponosni: pd-aktivnatura.hr i odvis.hr. | New clients, faster. See projects we are proud of: pd-aktivnatura.hr and odvis.hr. | https://ionie.io/en/reference |
| `/en/kontakt` | Kontakt \| ionie | Contact \| ionie | Prvi korak do novih klijenata je jedna poruka. Napišite što trebate ili dogovorite poziv. | The first step towards new clients is one message. Tell us what you need or book a call. | https://ionie.io/en/kontakt |
| `/en/privatnost` | Obavijest o privatnosti · ionie | Privacy notice \| ionie | Kako obrađujemo ime, e-mail i poruku iz obrasca na ionie.io: svrha, pravna osnova, primatelji, rok čuvanja i vaša prava. | How we process the name, email, and message submitted through the ionie.io form: purpose, legal basis, recipients, retention, and your rights. | https://ionie.io/en/privatnost |
| `/en/blog` | Blog \| ionie | Blog \| ionie | Objave ionie. Trenutačno nema objava. | Posts from ionie. There are no posts yet. | https://ionie.io/en/blog |

Shared image values for all six public pages:

| Key | HR source | Exact EN value |
| --- | --- | --- |
| `shared.og.image.url` | https://ionie.io/og/ionie-og-1200x630.jpg | https://ionie.io/og/ionie-en-og-1200x630.jpg |
| `shared.og.image.width` | 1200 | 1200 |
| `shared.og.image.height` | 630 | 630 |
| `shared.og.image.alt` | ionie — Prodajni prostor, online. | ionie: the sales floor, online. |
| `shared.twitter.image.alt` | ionie — Prodajni prostor, online. | ionie: the sales floor, online. |

The English OG image itself needs a new 1200 by 630 rendering. Its visible copy must be:

| Key | HR source | Exact EN image copy |
| --- | --- | --- |
| `og.image.logo.alt` | ionie | ionie |
| `og.image.headline` | Prodajni prostor, online. | The sales floor, online. |
| `og.image.lead` | Radimo cijeli put do upita: stranicu, video, mreže i oglase. | We take care of the website, video, social media, and ads that lead to enquiries. |

Exact noindex template metadata:

| Key | HR source | Exact EN value |
| --- | --- | --- |
| `blog-template.metadata.title` | Predložak članka \| ionie | Article template \| ionie |
| `blog-template.metadata.description` | Predložak članka. Nije objava. | Article template. This is not a published post. |
| `blog-template.metadata.robots` | index: false, follow: false | index: false, follow: false |
| `blog-template.metadata.canonical` | https://ionie.io/blog/predlozak | https://ionie.io/en/blog/predlozak |
| `blog-template.metadata.hreflang-hr` | https://ionie.io/blog/predlozak | https://ionie.io/blog/predlozak |
| `blog-template.metadata.hreflang-en` | Not present in HR | https://ionie.io/en/blog/predlozak |
| `blog-template.metadata.x-default` | https://ionie.io/blog/predlozak | https://ionie.io/blog/predlozak |

The template has no Open Graph or Twitter metadata in the current source, so none is added here. Production preview and indexing rules remain implementation configuration, not copy.

## Home JSON-LD

Keep `Organization`, `WebSite`, and `ImageObject`, their existing IDs, logo dimensions, and publisher relationship. Use the EN homepage URL for the English graph. Only language-bearing values change as follows. There are no personal names, addresses, offers, prices, or result guarantees.

| Key | HR source | Exact EN value |
| --- | --- | --- |
| `home.jsonld.organization.name` | ionie | ionie |
| `home.jsonld.organization.url` | https://ionie.io/ | https://ionie.io/en |
| `home.jsonld.organization.description` | Radimo cijeli put do upita: stranicu, video, mreže i oglase. | ionie is a web design studio. We take care of the website, video, social media, and ads that lead to enquiries. |
| `home.jsonld.logo.caption` | ionie | ionie |
| `home.jsonld.website.url` | https://ionie.io/ | https://ionie.io/en |
| `home.jsonld.website.name` | ionie | ionie |
| `home.jsonld.website.inLanguage` | hr | en |

## EN body word counts against C7 budgets

Counts use whitespace-separated words in the release copy above. Body counts include page-owned headings, paragraphs, CTAs, controls, FAQ text, form labels, all rotating endings, figure text, and the official client title. They exclude shared header and footer copy, metadata, URLs used only as metadata, ARIA labels, image alts, validation and status messages, hidden honeypots, and nonverbal symbols. The 40-word legal count includes the processing notice and complete consent checkbox sentence together. Rolling copy is counted once per distinct ending, without recounting its initial duplicate.

| HR route | EN route | EN body words | Body budget | EN form legal words | Legal budget | Result |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| `/` | `/en` | 173 | 220 | 40 | 40 | Pass: 47 body words under, legal at cap |
| `/usluge` | `/en/usluge` | 211 | 240 | None | None | Pass: 29 under |
| `/reference` | `/en/reference` | 27 | 80 | None | None | Pass: 53 under |
| `/kontakt` | `/en/kontakt` | 63 | 70 | 40 | 40 | Pass: 7 body words under, legal at cap |
| `/privatnost` | `/en/privatnost` | 966 | No C7 cap | None | None | Informational count |
| `/blog` | `/en/blog` | 6 | 40 | None | None | Pass: 34 under |
| `/blog/predlozak` | `/en/blog/predlozak` | 17 | No C7 cap; noindex | None | None | Informational count |

## Target English keyword candidates

These are research candidates, not claims of search demand. Each requires keyword research before adoption. They are not mandatory phrases to force into the copy. The noindex article template has no target keyword.

| EN page | Candidate | Research required |
| --- | --- | --- |
| `/en` | web design studio | [NEED: Ahrefs volume and KD] |
| `/en/usluge` | web design services | [NEED: Ahrefs volume and KD] |
| `/en/reference` | web design portfolio | [NEED: Ahrefs volume and KD] |
| `/en/kontakt` | web design enquiry | [NEED: Ahrefs volume and KD] |
| `/en/privatnost` | None, legal notice | Not applicable |
| `/en/blog` | web design blog | [NEED: Ahrefs volume and KD] |

Privacy has no target keyword because the page is a legal notice, not a search acquisition page.

## Translation decisions to confirm

1. **Locale and spelling.** The deck uses British English, including `enquiries`, `colour`, and `defence`, and specifies `en_GB`. Confirm the target market before changing spelling conventions or deploying `en_US` instead.
2. **Studio category.** `web design studio` is used in home metadata and Organization JSON-LD to identify the business category. Confirm that this is the preferred category phrase rather than a broader digital studio label.
3. **Service vocabulary.** `video` means work made from client footage unless On-site filming is added, `social media` covers profiles and posts, and `ads` covers setup on Google or Meta while the client covers ad spend. Confirm this matches the sales offer.
4. **Package grammar.** Locked labels remain exactly `Web`, `Full package`, `Monthly care`, and `On-site filming`. In running copy, package names take normal English articles where needed, as in `We are interested in the Full package`. Confirm this article use while keeping the visible labels unchanged.
5. **Work page client name.** The exact official client title remains in Croatian on `/en/reference`; domains remain unchanged. Confirm no additional English descriptor should appear, because none exists in the source.
6. **Legal title.** `Croatian Accounting Act` is the plain-English rendering of `Zakon o računovodstvu`. Confirm the preferred official English citation with legal counsel before launch.
7. **Hreflang defaults.** Croatian is the default, so `x-default` points to the corresponding HR route on both language versions. Each page also has a self-referencing canonical and reciprocal HR and EN alternates.
8. **Legal scope counting.** The 40-word form legal allowance is treated as the processing notice plus the consent sentence, excluding validation and status messages. Confirm that this matches the C7 budget definition.

## [NEED] list

- [NEED: Ahrefs volume and KD for every keyword candidate before selecting final targets.]
- [NEED: Official data controller and service provider details before launch. The source currently defers publishing them, and this deck does not invent them.]
- [NEED: Legal review of the English privacy notice, including the current Vercel participant status, Brevo processing locations and transfer safeguards, GDPR wording, AZOP wording, and the preferred English title of the Croatian Accounting Act.]
- [NEED: Juraj's confirmation of the translation decisions listed above before the copy is final.]
- [NEED: Brevo configuration in the deployment environment to verify enquiry delivery.]
