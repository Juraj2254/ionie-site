# Specifikacija ionie bloga

## Svrha i opseg

Ovaj dokument određuje strukturu, sadržajna polja, SEO i postupak objave za ionie blog. Namijenjen je uredniku sadržaja i razvojnom timu.

Indeks prikazuje prazno stanje. Predložak služi za pregled rasporeda članka.

## Pojmovi

| Pojam | Značenje |
| --- | --- |
| Objavljena objava | Markdown datoteka s vrijednostima `draft: false` i `noindex: false`. |
| Skica | Markdown datoteka s vrijednošću `draft: true`. Ne prikazuje se na indeksu ni u sitemapi. |
| Predložak | Stalna tehnička ruta `/blog/predlozak`. Nije objava. |

## Informacijska arhitektura i URL shema

| Ruta | Svrha | Indeksiranje | Sitemap |
| --- | --- | --- | --- |
| `/blog` | Hrvatski indeks objavljenih objava. | Da u produkciji. | Da. |
| `/blog/[slug]` | Jedna objava na hrvatskom. | Ovisi o polju `noindex`. | Samo objavljene objave. |
| `/blog/predlozak` | Prikaz predloška bez stvarnog sadržaja. | Uvijek `noindex, nofollow`. | Ne. |
| `/en/blog` | Engleski indeks kada engleska inačica bude odobrena. | Kasniji korak. | Kasniji korak. |
| `/en/blog/[slug]` | Engleska objava kada engleska inačica bude odobrena. | Kasniji korak. | Kasniji korak. |

Slug dolazi iz imena Markdown datoteke. Koristite mala slova bez dijakritike, brojeve i spojnice. Slug ne sadrži datum i ne mijenja se nakon objave.
Slug `predlozak` rezerviran je za predložak.

Primjeri slugova su `web-stranica-i-upiti` i `priprema-sadrzaja-za-web-stranicu`. Ovi primjeri opisuju samo oblik URL-a i nisu najavljene objave.

## Indeks bloga

Indeks automatski čita objavljene objave iz `content/blog/` i slaže ih od novije prema starijoj.

Vidljivi tekst praznog indeksa ostaje unutar proračuna od 40 riječi:

- Naslov: `Blog`
- Prazno stanje: `Trenutačno nema objava.`

Zaglavlje sadrži poveznicu `Javite se` prema obrascu na `/kontakt#upit`.

Kada postoje objavljene objave, svaka kartica prikazuje naslov, datum i sažetak. Naslov vodi na objavu.

## Polja objave

Svaka objava je jedna datoteka `content/blog/<slug>.md`.

| Polje | Obavezno | Pravilo |
| --- | --- | --- |
| `title` | Da | Jasno opisuje korist za čitatelja. Postaje H1, naslov stranice i `headline` u strukturiranim podacima. |
| `date` | Da | Stvarni datum objave u obliku `GGGG-MM-DD`, u navodnicima u YAML-u. |
| `summary` | Da | Kratak opis sadržaja. Koristi se na kartici, u meta opisu i Open Graph opisu. |
| Markdown tekst | Da | Tekst počinje nakon frontmattera. Ne dodajte drugi H1. Podnaslovi počinju s `##`. |
| `og` | Ne | Javna putanja slike iz `public/og/`, primjerice `/og/naziv-objave.jpg`. Podržani formati su JPEG, PNG i WebP. Zadana je zajednička ionie slika. |
| `draft` | Ne | Zadana vrijednost je `false`. Vrijednost `true` uklanja objavu s indeksa i iz sitemapa. |
| `noindex` | Ne | Zadana vrijednost je `false`. Vrijednost `true` postavlja `noindex, nofollow` i uklanja objavu s indeksa i iz sitemapa. |

Autor i izdavač u strukturiranim podacima su organizacija `ionie`. Objava ne prikazuje osobno potpisivanje.

Open Graph slika ima dimenzije 1200 × 630 piksela. Naslov objave koristi se kao zamjenski opis slike.

## Metapodaci i strukturirani podaci

Metapodaci objave obuhvaćaju sljedeća polja.

- `<title>` u obliku `<naslov> | ionie`.
- Meta opis iz polja `summary`.
- Kanonski URL `https://ionie.io/blog/<slug>`.
- `og:type` s vrijednošću `article`.
- `og:title`, `og:description`, `og:url` i `og:image`.
- `article:published_time` iz polja `date`.
- Twitter karticu `summary_large_image`.
- `Article` JSON-LD s poljima `headline`, `description`, `datePublished`, `image`, `mainEntityOfPage`, `author` i `publisher`.

Polje `keywords` nije potrebno. Primarna ključna riječ usmjeruje naslov, sažetak, podnaslove i tekst. Ne ponavljajte je umjetno.

## Interno linkanje

Svaka objava završava s dvije stalne poveznice:

- `Usluge` vodi na `/usluge` kada čitatelj želi vidjeti ponudu.
- `Javite se` vodi izravno na obrazac `/kontakt#upit`.

U tekstu dodajte poveznicu samo kada pomaže čitatelju. Početna stranica `/`, usluge `/usluge` i kontakt `/kontakt` moraju biti dostupni iz sadržaja ili završnog bloka. Ne stavljajte poveznicu na svaku ponovljenu ključnu riječ.

Indeks i pojedina objava ne vode na `/blog/predlozak`.

## Plan ključnih riječi

Primarna tema indeksa je **web stranica i upiti**. Ovo je neizmjereni kandidat. Ne navodimo volumen ni težinu ključne riječi.

Polazišta iz `seo.md` su „izrada web stranica i video” za `/`, „izrada web stranice i oglašavanje” za `/usluge`, „primjeri web stranica” za `/reference` i „upit za izradu web stranice” za `/kontakt`. Za članke koristimo uže uredničke kandidate koji odgovaraju na pojedina pitanja. Prije pisanja provjerite namjeru pretraživanja.

| Tema | Kandidati za ključne riječi |
| --- | --- |
| Put do upita | web stranica za upite, sadržaj web stranice, obrazac za upit na web stranici |
| Ponuda i prikaz | predstavljanje usluga na webu, video na web stranici |
| Doseg | web stranica i oglašavanje |
| Priprema i redizajn | priprema sadržaja za web stranicu, redizajn web stranice |
| Provjera i praćenje | brzina web stranice, analitika web stranice |

## Prijedlozi tema

| Radni naslov | Kratka svrha |
| --- | --- |
| Kako web stranica dovodi do upita | Objasniti put posjetitelja od prvog sadržaja do jasnog sljedećeg koraka. |
| Što posjetitelj treba vidjeti prije nego što pošalje upit | Prikazati koje informacije uklanjaju nejasnoće prije kontakta. |
| Kako oblikovati obrazac za upit | Objasniti izbor polja, oznake i poruke o pogreškama. |
| Kako brzina web stranice utječe na posjetitelje | Prikazati osnovne uzroke spore stranice i što provjeriti prije izmjena. |
| Kako predstaviti usluge na jednoj web stranici | Pomoći čitatelju da usporedi ponudu i odabere sljedeći korak. |
| Što video na web stranici treba pokazati | Odrediti sadržaj i mjesto videa uz ostatak stranice. |
| Kako povezati web stranicu, mreže i oglase | Prikazati ulogu svakog kanala na putu prema upitu. |
| Kada je vrijeme za redizajn web stranice | Navesti provjerljive znakove da postojeća stranica otežava sljedeći korak. |
| Kako pripremiti sadržaj za novu web stranicu | Navesti stvarne materijale i odluke potrebne prije izrade. |
| Što pratiti nakon objave web stranice | Odabrati korisne pokazatelje bez izmišljanja ciljnih rezultata. |

Ovo su radni prijedlozi, ne objavljeni naslovi. Prije pisanja svake objave potrebni su stvarni sadržaj, datum i odobrenje.

## Prazno stanje i skice

Ako nijedna datoteka nije objavljena, indeks prikazuje `Trenutačno nema objava.`

Skica može imati vlastiti URL za pregled. Mora imati `draft: true` i `noindex: true`. Skica ne ulazi na indeks ni u sitemap.

Predložak `/blog/predlozak` uvijek ima `noindex, nofollow`. Njegovi podaci su označeni s `[PLACEHOLDER]`.

## Dodavanje objave

1. Izradite datoteku `content/blog/<slug>.md` s vrijednostima `draft: true` i `noindex: true`.
2. Upišite stvarne podatke u `title`, `date`, `summary` i Markdown tekst.
3. Dodajte sliku u `public/og/` samo ako objavi treba posebna Open Graph slika.
4. Povežite tekst s relevantnim internim stranicama.
5. Pokrenite lint, typecheck i build.
6. Pregledajte objavu na mobilnoj i desktop širini.
7. Nakon odobrenja postavite `draft: false` i `noindex: false`.
8. Provjerite indeks, Article JSON-LD, Open Graph metapodatke i `/sitemap.xml`.

## Provjera prije objave

- Nepostojeći slug vraća 404.
- Objavljena objava vraća 200 i nalazi se na indeksu i u sitemapi.
- Skica i predložak imaju `noindex, nofollow` i nisu u sitemapi.
- Stranica ima jedan H1 i ispravan kanonski URL.
- Article JSON-LD nema osobno ime, cijene, izmišljene rezultate ni jamstva.
- Poveznice `Usluge` i `Javite se` rade.
- Na širinama 390 i 1440 piksela nema vodoravnog overflowa.
- `DesignScripts` učitava se na blog stranicama, ne u korijenskom layoutu.

[NEED: odobrenje praznog indeksa i predloška prije produkcijske objave.]

[NEED: stvarni sadržaj, datumi i eventualne posebne OG slike prije prve objave.]

[NEED: odabir prve teme i podaci o volumenu i težini ključnih riječi ako se teme žele rangirati prema potražnji.]
