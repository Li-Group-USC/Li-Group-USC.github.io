"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/nav";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const path = pathname.replace(/\/+$/, "") || "/";
  const isActive = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="wrap">
        <div className="brand">
          <Link href="/" className="home" aria-label="Li Research Group, home"><b>Li Group</b></Link>
          <span className="aff school">
            <i aria-hidden="true">|</i>
            <a href="https://viterbi.usc.edu/" target="_blank" rel="noreferrer">Viterbi School of Engineering</a>
          </span>
          <span className="aff univ">
            <i aria-hidden="true">|</i>
            <a href="https://www.usc.edu/" target="_blank" rel="noreferrer">University of Southern California</a>
          </span>
        </div>

        <button className="nav-toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((o) => !o)}>
          <span className="sr-only">Menu</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>

        <nav id="site-nav" className={`nav${open ? " open" : ""}`} aria-label="Primary">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
