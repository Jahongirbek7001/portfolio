import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 — Page not found",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`dark ${fontVariables}`}>
      <body>
        <main className="container-page flex min-h-svh flex-col justify-center py-32">
          <p className="text-kicker text-muted-foreground">404</p>
          <h1 className="text-h1 mt-5 max-w-2xl text-balance">This page took a different route.</h1>
          <p className="text-muted-foreground mt-5 text-lg">The link may be broken, or the page may have moved.</p>
          {/* Full reload on purpose: this page renders outside the app's root layout and router. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/"
            className="bg-primary text-primary-foreground mt-10 inline-flex h-11 w-fit items-center rounded-full px-6 text-sm font-medium"
          >
            Back home
          </a>
        </main>
      </body>
    </html>
  );
}
