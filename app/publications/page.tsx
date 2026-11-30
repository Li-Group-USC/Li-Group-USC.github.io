import type { Metadata } from "next";
import PublicationList from "@/components/PublicationList";
import { preprints, publications, site } from "@/lib/data";

export const metadata: Metadata = { title: "Publications" };

export default function PublicationsPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <p className="kicker">Publications</p>
        <h1>Papers and preprints</h1>
        <p className="lede">
          {publications.length} papers and {preprints.length} preprints. Also on{" "}
          <a href={site.scholar} target="_blank" rel="noopener noreferrer">Google Scholar</a>.
        </p>
      </header>
      <PublicationList pubs={publications} preprints={preprints} />
    </div>
  );
}
