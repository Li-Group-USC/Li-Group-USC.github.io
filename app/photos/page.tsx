import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import { photos } from "@/lib/data";

export const metadata: Metadata = { title: "Photos" };

export default function PhotosPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <p className="kicker">Photos</p>
        <h1>Life in the group</h1>
      </header>
      <Gallery photos={photos} />
    </div>
  );
}
