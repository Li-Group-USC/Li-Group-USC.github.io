import type { Publication } from "@/lib/data";

/** Split "Phys. Rev. Lett. <strong>134</strong>, 106401" into journal name and volume/pages. */
function splitVenue(venue: string) {
  const i = venue.indexOf("<strong>");
  return i > 0 ? { journal: venue.slice(0, i).trim(), rest: venue.slice(i) } : { journal: venue, rest: "" };
}

/** One publication entry. Content strings come from data/publications.json (trusted, may contain inline HTML). */
export default function PubItem({ pub, showNumber = true }: { pub: Publication; showNumber?: boolean }) {
  const { journal, rest } = splitVenue(pub.venue);
  const numbered = showNumber && pub.n !== undefined;
  const status = pub.status === "in press" ? "in press" : pub.status === "submitted" ? "submitted" : null;

  return (
    <li className={`pub${numbered ? "" : " no-n"}`}>
      {numbered && <span className="pub-n">{pub.n}</span>}
      <div>
        {pub.url ? (
          <a className="pub-title" href={pub.url} target="_blank" rel="noopener noreferrer" dangerouslySetInnerHTML={{ __html: pub.title }} />
        ) : (
          <span className="pub-title" dangerouslySetInnerHTML={{ __html: pub.title }} />
        )}
        <div className="pub-authors" dangerouslySetInnerHTML={{ __html: pub.authors }} />
        <div className="pub-venue">
          {journal && <i dangerouslySetInnerHTML={{ __html: journal }} />}
          {rest && <> <span dangerouslySetInnerHTML={{ __html: rest }} /></>}
          {status && <>{journal ? ", " : ""}{journal ? status : status[0].toUpperCase() + status.slice(1)}</>} ({pub.year})
        </div>
        {(pub.note || pub.press) && (
          <div className="pub-meta">
            {pub.note && <span className="note">{pub.note}</span>}
            {pub.press && (
              <span>
                Press:{" "}
                {pub.press.map((p, i) => (
                  <span key={p.url}>
                    {i > 0 && ", "}
                    <a href={p.url} target="_blank" rel="noopener noreferrer">{p.label}</a>
                  </span>
                ))}
              </span>
            )}
          </div>
        )}
      </div>
    </li>
  );
}
