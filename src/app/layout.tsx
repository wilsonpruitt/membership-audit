import type { Metadata } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const description =
  "How to run the annual membership audit the Book of Discipline already requires (¶231): what the roll should contain, which removal path applies to whom, and the correspondence to send. Free, with optional worksheets. Nothing leaves your browser.";

export const metadata: Metadata = {
  // Absolute URLs for the Open Graph card, which link scrapers require.
  metadataBase: new URL("https://memberaudit.wrootlabs.com"),
  title: "Membership audit — a free guide and worksheet for United Methodist churches",
  description,
  openGraph: {
    title: "The membership audit",
    description,
    url: "/",
    siteName: "Membership audit",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The membership audit",
    description,
  },
};

const navLinks = [
  { href: "/guide", label: "The guide" },
  { href: "/cleanup", label: "Roll cleanup" },
  { href: "/reconcile", label: "Reconciliation" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${ebGaramond.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="border-b border-border-hair bg-ivory">
          <nav className="max-w-3xl mx-auto flex flex-wrap items-baseline gap-x-6 gap-y-2 px-6 py-4">
            <Link
              href="/"
              className="display text-xl no-underline"
              style={{ color: "var(--fen)" }}
            >
              Membership audit
            </Link>
            <div className="flex gap-5 text-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="no-underline hover:underline"
                  style={{ color: "var(--fen-mist)" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-border-hair mt-24 bg-ivory">
          <div className="max-w-3xl mx-auto px-6 py-8 text-sm space-y-3">
            <p style={{ color: "var(--fg-muted)" }}>
              A free tool from{" "}
              <a href="https://wrootlabs.com">Wroot Labs</a>. Nothing you enter is
              transmitted or stored anywhere but your own browser.
            </p>
            <p className="text-xs" style={{ color: "var(--fg-quiet)" }}>
              Citations refer to the 2020/2024 <em>Book of Discipline of The United
              Methodist Church</em>, © The United Methodist Publishing House. This
              site is not affiliated with the General Council on Finance and
              Administration or with any annual conference, and nothing here is legal
              advice. Verify against your conference&rsquo;s official copy before
              taking a charge conference action.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
