import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { site } from "@/lib/data";
import "./globals.css";

const sans = localFont({
  src: "./fonts/inter-var.woff2",
  weight: "300 700",
  variable: "--font-sans",
  display: "swap",
});

const serif = localFont({
  src: [
    { path: "./fonts/source-serif-4.woff2", weight: "400 700", style: "normal" },
    { path: "./fonts/source-serif-4-italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: `${site.name} · USC`, template: `%s · ${site.name}` },
  description:
    "The Li Research Group at USC develops and applies first-principles many-body methods to excited-state phenomena in quantum materials.",
};

export const viewport: Viewport = { themeColor: "#f4f5fb" };

// Light is the default. A dark theme is applied only if the visitor chose it (footer toggle).
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
