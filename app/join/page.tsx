import type { Metadata } from "next";
import { site } from "@/lib/data";

export const metadata: Metadata = { title: "Join us" };

const OPENINGS = [
  {
    title: "Ph.D. students",
    body: "We are actively looking for Ph.D. students who are self-motivated and interested in theoretical and computational materials science and condensed matter physics. Prospective students are encouraged to contact Prof. Li directly by email.",
  },
  {
    title: "Postdoctoral scholars",
    body: "We are actively looking for postdocs with experience in first-principles computation of excited-state and electron–phonon coupling properties of quantum materials, in particular with the GW, GW-BSE, DFPT, and/or TDDFT approaches. Experience in ab initio methodology development is much appreciated. Please email Prof. Li with your CV and a brief statement of research interests.",
  },
  {
    title: "Undergraduates",
    body: "Undergraduate research opportunities are always available. Current undergraduates interested in theories of quantum materials and computational materials research are encouraged to contact Prof. Li directly by email.",
  },
];

export default function JoinPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <p className="kicker">Openings</p>
        <h1>Join the group</h1>
        <p className="lede">We combine many-body theory, method development, and leadership-class supercomputing.</p>
      </header>
      <div className="openings">
        {OPENINGS.map((o) => (
          <section key={o.title} className="opening">
            <h2>{o.title}</h2>
            <p>{o.body}</p>
          </section>
        ))}
      </div>
      <section className="join-band" style={{ marginTop: 28 }}>
        <div>
          <h2>Prof. Zhenglu Li</h2>
          <p>Mork Family Department of Chemical Engineering and Materials Science, USC</p>
        </div>
        <a className="btn" href={`mailto:${site.email}`}>{site.email}</a>
      </section>
    </div>
  );
}
