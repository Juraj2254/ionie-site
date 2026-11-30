import { formatBlogDate } from "@/lib/blog";

export function BlogArticle({
  title,
  date,
  dateLabel,
  summary,
  bodyHtml,
  notice,
}: {
  title: string;
  date?: string;
  dateLabel?: string;
  summary: string;
  bodyHtml: string;
  notice?: string;
}) {
  return (
    <main id="sadrzaj" className="blog-page">
      <section className="board blog-heading" aria-labelledby="h1">
        <div className="lead-tile" data-reveal="0">
          <div className="blog-heading-copy">
            {notice ? <p className="t-tape blog-notice">{notice}</p> : null}
            <h1 id="h1">{title}</h1>
          </div>
          <div className="blog-summary">
            <p className="t-small blog-date">
              {date ? <time dateTime={date}>{formatBlogDate(date)}</time> : dateLabel}
            </p>
            <p className="t-lead">{summary}</p>
          </div>
        </div>
      </section>
      <section className="board blog-body" aria-label="Sadržaj članka">
        <article className="tile blog-article" data-reveal="0" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
        <nav className="tile blog-links" aria-label="Povezane stranice" data-reveal="1">
          <a className="t-h3 blog-services" href="/usluge">
            Usluge
          </a>
          <a className="btn" href="/kontakt#upit">
            Javite se<span aria-hidden="true">→</span>
          </a>
        </nav>
      </section>
    </main>
  );
}
