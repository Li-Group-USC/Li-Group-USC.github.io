// Builds the shareable Claude artifact from the same data/*.json the Next.js site uses.
//   node scripts/build-artifact.mjs   ->  artifact/dist/li-group-site.html  (+ prints the image file list)
// The artifact renders these as defaults; edits made in the artifact live in its shared store
// and are synced back into data/*.json separately.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const read = (p) => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url), "utf8"));
const relImg = (v) => (typeof v === "string" && v.startsWith("/img/") ? v.slice(1) : v);
const fixImages = (x) =>
  Array.isArray(x) ? x.map(fixImages)
  : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, fixImages(relImg(v))]))
  : relImg(x);

const pubs = read("data/publications.json");
const data = fixImages({
  site: read("data/site.json"),
  home: {
    kicker: "USC Viterbi · Mork Family Department of Chemical Engineering and Materials Science",
    title: "Computational Quantum Materials Research Group",
    intro:
      "We develop and apply first-principles many-body methods to study excited-state phenomena in quantum materials, using high-performance computing to describe interactions among electrons, and between electrons and other excitations such as phonons.",
    join: "We are looking for Ph.D. students, postdocs, and undergraduate researchers interested in theoretical and computational quantum materials.",
  },
  research: read("data/research.json"),
  people: read("data/people.json"),
  publications: { scholar: pubs.scholar, items: pubs.items, preprints: pubs.preprints },
  news: read("data/news.json"),
  photos: read("data/photos.json"),
  join: {
    intro: "We combine many-body theory, method development, and leadership-class supercomputing.",
    openings: [
      { title: "Ph.D. students", body: "We are actively looking for Ph.D. students who are self-motivated and interested in theoretical and computational materials science and condensed matter physics. Prospective students are encouraged to contact Prof. Li directly by email." },
      { title: "Postdoctoral scholars", body: "We are actively looking for postdocs with experience in first-principles computation of excited-state and electron–phonon coupling properties of quantum materials, in particular with the GW, GW-BSE, DFPT, and/or TDDFT approaches. Experience in ab initio methodology development is much appreciated. Please email Prof. Li with your CV and a brief statement of research interests." },
      { title: "Undergraduates", body: "Undergraduate research opportunities are always available. Current undergraduates interested in theories of quantum materials and computational materials research are encouraged to contact Prof. Li directly by email." },
    ],
  },
});

const json = JSON.stringify(data).replace(/</g, "\\u003c").replaceAll("\u2028", "\\u2028").replaceAll("\u2029", "\\u2029");
const tpl = readFileSync(new URL("../artifact/template.html", import.meta.url), "utf8");
if (!tpl.includes("/*__DATA__*/null")) throw new Error("template is missing the /*__DATA__*/null placeholder");
mkdirSync(new URL("../artifact/dist/", import.meta.url), { recursive: true });
const out = tpl.replace("/*__DATA__*/null", json);
writeFileSync(new URL("../artifact/dist/li-group-site.html", import.meta.url), out);

// Images the page references, for the publish `files` map.
const imgs = new Set();
JSON.stringify(data).replace(/"(img\/[^"]+)"/g, (_, p) => imgs.add(p));
for (const p of data.photos) imgs.add(`img/photos/thumbs/${p.file}`), imgs.add(`img/photos/${p.file}`);
console.log(JSON.stringify({ bytes: out.length, images: [...imgs].sort() }, null, 1));
