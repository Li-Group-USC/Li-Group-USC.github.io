import type { Metadata } from "next";
import { asset, formatDate, news } from "@/lib/data";

export const metadata: Metadata = { title: "News" };

export default function NewsPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <p className="kicker">News</p>
        <h1>What’s new</h1>
      </header>
      {news.map((n) => (
        <article key={n.date + n.title} id={n.date} className="post">
          <time dateTime={n.date}>{formatDate(n.date, { year: "numeric", month: "long", day: "numeric" })}</time>
          <div>
            <h2>{n.title}</h2>
            {n.image && <img src={asset(n.image)} alt="" loading="lazy" />}
            <div className="post-body" dangerouslySetInnerHTML={{ __html: n.body }} />
            {n.link && (
              <a className="more" href={n.link.url} target="_blank" rel="noopener noreferrer">
                {n.link.label}
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
