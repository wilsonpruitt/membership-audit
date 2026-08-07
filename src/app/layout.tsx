import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Membership Audit — free UMC roll-cleanup and reporting tool",
  description:
    "A free, self-service tool that helps United Methodist churches run their ¶231-required annual membership audit — roll cleanup per ¶228.2.b and reporting reconciliation. Everything stays in your browser.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100">
        <header className="border-b border-neutral-200 dark:border-neutral-800">
          <nav className="max-w-4xl mx-auto flex items-center gap-6 px-4 py-3 text-sm">
            <Link href="/" className="font-semibold">
              Membership Audit
            </Link>
            <Link href="/cleanup" className="text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100">
              Roll cleanup
            </Link>
            <Link href="/reconcile" className="text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100">
              Reporting reconciliation
            </Link>
            <span className="ml-auto text-xs text-neutral-400">Free — nothing leaves your browser</span>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-neutral-200 dark:border-neutral-800 mt-16">
          <div className="max-w-4xl mx-auto px-4 py-6 text-xs text-neutral-400">
            A free Wroot Labs tool. Not affiliated with the General Council on Finance and
            Administration or your annual conference. Always verify Discipline citations
            against your conference&apos;s official 2024 Book of Discipline.
          </div>
        </footer>
      </body>
    </html>
  );
}
