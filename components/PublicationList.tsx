"use client";

import { useMemo, useState } from "react";
import type { Publication } from "@/lib/data";
import PubItem from "./PubItem";

const stripTags = (s: string) => s.replace(/<[^>]+>/g, "");
type Filter = "all" | "selected" | number | "older";
/** The group started in 2023; earlier papers are shown as one "Before 2023" section. */
const GROUP_START = 2023;

export default function PublicationList({ pubs, preprints }: { pubs: Publication[]; preprints: Publication[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  // One list of papers and preprints, newest first by number, grouped by year.
  const all = useMemo(() => [...pubs, ...preprints].sort((a, b) => (b.n ?? 0) - (a.n ?? 0)), [pubs, preprints]);

  const recentYears = useMemo(
    () => [...new Set(all.map((p) => p.year))].sort((a, b) => b - a).filter((y) => y >= GROUP_START),
    [all],
  );
  const oldest = Math.min(...recentYears);

  const matches = (p: Publication) => {
    const q = query.trim().toLowerCase();
    return !q || stripTags(`${p.title} ${p.authors} ${p.venue} ${p.year}`).toLowerCase().includes(q);
  };

  const groups = (() => {
    const shown = all.filter((p) => {
      if (!matches(p)) return false;
      if (filter === "selected") return p.selected;
      if (filter === "older") return p.year < oldest;
      if (typeof filter === "number") return p.year === filter;
      return true;
    });
    const byYear = new Map<number, Publication[]>();
    for (const p of shown) {
      const key = p.year < oldest ? 0 : p.year;
      byYear.set(key, [...(byYear.get(key) ?? []), p]);
    }
    return [...byYear.entries()]
      .sort((a, b) => b[0] - a[0])
      .map(([y, items]) => ({ label: y === 0 ? `Before ${oldest}` : String(y), items }));
  })();

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "selected", label: "Selected" },
    ...recentYears.map((y) => ({ key: y as Filter, label: String(y) })),
    { key: "older", label: `Before ${oldest}` },
  ];

  return (
    <>
      <div className="pub-tools">
        <label className="search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <span className="sr-only">Search publications</span>
          <input type="search" placeholder="Search title, author, journal" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <div className="filters" role="group" aria-label="Filter">
          {filters.map((f) => (
            <button key={String(f.key)} aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <p className="legend">Bold: Li group members · * corresponding author · † equal contribution</p>

      {groups.length === 0 && <p className="empty">No publications match “{query}”.</p>}

      {groups.map((g) => (
        <section key={g.label} className="pub-group">
          <h2 className="year-label">{g.label}</h2>
          <ul className="pub-list">
            {g.items.map((p) => (
              <PubItem key={p.id} pub={p} />
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
