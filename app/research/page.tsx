import type { Metadata } from "next";
import PubItem from "@/components/PubItem";
import { asset, pubById, research } from "@/lib/data";

export const metadata: Metadata = { title: "Research" };

export default function ResearchPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <p className="kicker">Research</p>
        <h1>Many-body theory of excited states in materials</h1>
        <p className="lede" dangerouslySetInnerHTML={{ __html: research.intro }} />
        <nav className="toc" aria-label="Research areas">
          {research.areas.map((a, i) => (
            <a key={a.id} href={`#${a.id}`}>
              <span className="mono">0{i + 1}</span>
              {a.short}
            </a>
          ))}
        </nav>
      </header>

      {research.areas.map((a, i) => (
        <section key={a.id} id={a.id} className="area">
          <div className="area-aside">
            <span className="num">0{i + 1}</span>
            <h2 dangerouslySetInnerHTML={{ __html: a.title }} />
            <img src={asset(a.image)} alt={a.alt} loading="lazy" />
          </div>
          <div className="area-body">
            {a.body.map((para, j) => (
              <p key={j} dangerouslySetInnerHTML={{ __html: para }} />
            ))}
            <h3>Relevant publications</h3>
            <ul className="pub-list">
              {a.pubs.map((id) => {
                const p = pubById(id);
                return p ? <PubItem key={id} pub={p} showNumber={false} /> : null;
              })}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
