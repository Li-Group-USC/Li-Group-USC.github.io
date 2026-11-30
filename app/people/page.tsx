import type { Metadata } from "next";
import { asset, people } from "@/lib/data";

export const metadata: Metadata = { title: "People" };

const initials = (name: string) =>
  name
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

export default function PeoplePage() {
  const { pi, groups, alumni } = people;
  const alumniSorted = [...alumni].sort((a, b) => b.year - a.year); // stable: data order breaks ties

  return (
    <div className="wrap">
      <header className="page-head">
        <p className="kicker">People</p>
        <h1>The group</h1>
      </header>

      <section className="pi">
        <img src={asset(pi.photo)} alt={`Portrait of ${pi.name}`} />
        <div>
          <p className="kicker">Principal Investigator</p>
          <h2>{pi.name}</h2>
          <div className="role">{pi.title}</div>
          <div className="muted">{pi.affiliation}</div>
          <dl>
            <dt>Email</dt>
            <dd><a href={`mailto:${pi.email}`}>{pi.email}</a></dd>
            <dt>Office</dt>
            <dd>{pi.office}</dd>
          </dl>
          <div className="link-row">
            {pi.links.map((l) => (
              <a key={l.url} className="btn ghost small" href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>
            ))}
          </div>
        </div>
      </section>

      {groups
        .filter((g) => g.members.length > 0)
        .map((g) => (
          <section key={g.title} className="section" style={{ paddingBottom: 0 }}>
            <div className="section-head">
              <h2>{g.title}</h2>
            </div>
            <div className="member-grid">
              {g.members.map((m) => (
                <article key={m.name} className="member">
                  {m.photo ? (
                    <img
                      className="photo"
                      src={asset(m.photo)}
                      alt={`Portrait of ${m.name}`}
                      loading="lazy"
                      style={m.photoPosition ? { objectPosition: m.photoPosition } : undefined}
                    />
                  ) : (
                    <div className="photo initials" aria-hidden>{initials(m.name)}</div>
                  )}
                  <div className="info">
                    <h3>{m.name}</h3>
                    <div className="role">{m.role}</div>
                    {m.education && (
                      <ul>
                        {m.education.map((e) => <li key={e}>{e}</li>)}
                      </ul>
                    )}
                    {m.email && <a className="mail" href={`mailto:${m.email}`}>{m.email}</a>}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="section-head">
          <h2>Alumni</h2>
        </div>
        <div className="alumni-wrap">
          <table className="alumni">
            <tbody>
              {alumniSorted.map((a) => (
                <tr key={a.name}>
                  <td>{a.name}</td>
                  <td>{[a.role, a.affiliation].filter(Boolean).join(", ")}</td>
                  <td>{a.year}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
