import Link from "next/link";
import Carousel from "@/components/Carousel";
import PubItem from "@/components/PubItem";
import { asset, formatDate, news, photos, publications, research, site } from "@/lib/data";

export default function Home() {
  const selected = publications.filter((p) => p.selected).slice(0, 4);

  return (
    <div className="wrap">
      <section className="hero">
        <div>
          <p className="kicker">USC Viterbi · Mork Family Department of Chemical Engineering and Materials Science</p>
          <h1>Computational Quantum Materials Research Group</h1>
        </div>
        <div>
          <p className="intro">
            We develop and apply first-principles many-body methods to study excited-state phenomena in quantum
            materials, using high-performance computing to describe interactions among electrons, and between electrons
            and other excitations such as phonons.
          </p>
          <div className="links">
            <Link className="more" href="/research">Our research</Link>
            <Link className="more" href="/join">Join us</Link>
          </div>
        </div>
      </section>

      <Carousel photos={photos} />

      <section className="section">
        <div className="section-head">
          <h2>Research</h2>
          <Link className="more" href="/research">All research</Link>
        </div>
        <div className="areas">
          {research.areas.map((a, i) => (
            <Link key={a.id} href={`/research#${a.id}`} className="area-card">
              <img src={asset(a.image)} alt={a.alt} loading="lazy" />
              <div className="body">
                <span className="num">0{i + 1}</span>
                <h3>{a.short}</h3>
                <p dangerouslySetInnerHTML={{ __html: a.summary }} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section split" style={{ paddingTop: 0 }}>
        <div>
          <div className="section-head">
            <h2>News</h2>
            <Link className="more" href="/news">All news</Link>
          </div>
          <ul className="news-list">
            {news.slice(0, 5).map((n) => (
              <li key={n.date + n.title}>
                <time dateTime={n.date}>{formatDate(n.date, { year: "numeric", month: "short" })}</time>
                <Link href={`/news#${n.date}`}>{n.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="section-head">
            <h2>Selected papers</h2>
            <Link className="more" href="/publications">All publications</Link>
          </div>
          <ul className="pub-list">
            {selected.map((p) => (
              <PubItem key={p.id} pub={p} showNumber={false} />
            ))}
          </ul>
        </div>
      </section>

      <section className="join-band">
        <div>
          <h2>Join the group</h2>
          <p>We are looking for Ph.D. students, postdocs, and undergraduate researchers interested in theoretical and computational quantum materials.</p>
        </div>
        <div className="link-row">
          <Link className="btn" href="/join">Openings</Link>
          <a className="btn ghost" href={`mailto:${site.email}`}>Email Prof. Li</a>
        </div>
      </section>
    </div>
  );
}
