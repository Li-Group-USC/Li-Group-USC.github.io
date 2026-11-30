import Link from "next/link";
import { site } from "@/lib/data";
import { NAV } from "@/lib/nav";
import ThemeToggle from "./ThemeToggle";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="footer-name">{site.name}</div>
            <p>
              {site.department}
              <br />
              {site.school}, {site.university}
              <br />
              {site.address}
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={site.scholar} target="_blank" rel="noopener noreferrer">Google Scholar</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}, University of Southern California</span>
          <ThemeToggle />
        </div>
      </div>
    </footer>
  );
}
