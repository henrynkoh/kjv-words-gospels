import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rightly Dividing the Word | KJV Moments",
  description:
    "A KJV-rooted study site focused on Jesus' divinity claims, with audience/tone-tailored talk tracks.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <header className="w-full border-b border-black/10 bg-background/70 backdrop-blur">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link
              href="/"
              className="font-semibold tracking-tight text-lg hover:opacity-90 transition-opacity"
            >
              Rightly Dividing the Word
            </Link>
            <nav className="flex items-center gap-4 text-sm">
              <Link
                href="/moments"
                className="hover:opacity-80 transition-opacity"
              >
                Moments
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 w-full">
          <div className="max-w-4xl mx-auto px-4 py-8">{children}</div>
        </main>

        <footer className="w-full border-t border-black/10">
          <div className="max-w-4xl mx-auto px-4 py-6 text-sm text-foreground/80">
            (c) {new Date().getFullYear()} Rightly Dividing the Word. KJV study pages.
          </div>
        </footer>
      </body>
    </html>
  );
}
