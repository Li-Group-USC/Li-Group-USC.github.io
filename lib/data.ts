// Typed access to the JSON content in /data. Edit those files to update the site;
// pages are prerendered from them at build time.
import siteJson from "@/data/site.json";
import peopleJson from "@/data/people.json";
import pubsJson from "@/data/publications.json";
import researchJson from "@/data/research.json";
import newsJson from "@/data/news.json";
import photosJson from "@/data/photos.json";

export type Site = typeof siteJson;

export type Member = {
  name: string;
  role: string;
  photo?: string;
  education?: string[];
  email?: string;
  links?: { label: string; url: string }[];
  photoPosition?: string; // CSS object-position for the crop, e.g. "50% 20%"
};
export type Alumnus = { name: string; role: string; affiliation?: string; year: number };
export type People = {
  pi: {
    name: string; title: string; affiliation: string; photo: string;
    email: string; office: string; links: { label: string; url: string }[];
  };
  groups: { title: string; members: Member[] }[];
  alumni: Alumnus[];
};

/**
 * `authors`, `title` and `venue` may contain inline HTML (<sub>, <em>, <strong>, <sup>).
 * Only the PI (Z. Li) is wrapped in <strong> in `authors`.
 */
export type Publication = {
  id: string;
  n?: number; // position in the combined list of papers and preprints (CV order)
  year: number;
  status: "published" | "in press" | "submitted";
  selected?: boolean;
  authors: string;
  title: string;
  venue: string;
  url?: string;
  note?: string;
  press?: { label: string; url: string }[];
};

export type ResearchArea = {
  id: string; title: string; short: string; summary: string;
  image: string; alt: string; body: string[]; pubs: string[];
};

export type NewsItem = { date: string; title: string; body: string; image?: string; link?: { label: string; url: string } };
/**
 * Home-page carousel options: `position` is a CSS object-position for the crop, e.g. "50% 20%";
 * `fit: "contain"` shows the whole photo with blank margins instead of cropping (use for portrait photos).
 */
export type Photo = { file: string; caption: string; when: string; position?: string; fit?: "contain" };

export const site: Site = siteJson;
export const people: People = peopleJson;
export const publications = [...pubsJson.items].sort((a, b) => b.n - a.n) as Publication[];
export const preprints = [...pubsJson.preprints].sort((a, b) => b.n - a.n) as Publication[];
export const research: { intro: string; areas: ResearchArea[] } = researchJson;
export const news: NewsItem[] = [...newsJson].sort((a, b) => b.date.localeCompare(a.date));
export const photos = photosJson as Photo[];

export const pubById = (id: string) => publications.find((p) => p.id === id) ?? preprints.find((p) => p.id === id);

/** Prefix public asset paths so they also work under a GitHub Pages project basePath. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

/** Dates may be "YYYY-MM-DD", "YYYY-MM" or "YYYY"; only the parts that are given are shown. */
export const formatDate = (iso: string, opts: Intl.DateTimeFormatOptions = { year: "numeric", month: "short", day: "numeric" }) => {
  const parts = iso.split("-").length;
  const shown: Intl.DateTimeFormatOptions = { ...opts };
  if (parts < 3) delete shown.day;
  if (parts < 2) delete shown.month;
  return new Date(`${[iso, "01", "01"].slice(0, 4 - parts).join("-")}T12:00:00`).toLocaleDateString("en-US", shown);
};
