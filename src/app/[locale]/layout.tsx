import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { fontVariables } from "../fonts";
import "../globals.css";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { Providers } from "@/components/providers";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { CommandMenu } from "@/components/command-menu";
import { personJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getDictionary();
  return {
    metadataBase: new URL(profile.siteUrl),
    title: { default: dict.meta.title, template: `%s — ${profile.name}` },
    description: dict.meta.description,
    authors: [{ name: profile.name }],
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
    openGraph: {
      type: "website",
      siteName: profile.name,
      locale: locale === "uz" ? "uz_UZ" : "en_US",
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0e1014" },
    { media: "(prefers-color-scheme: light)", color: "#fbfaf7" },
  ],
};

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const { locale, dict } = await getDictionary();
  const otherLocale = locales.find((l) => l !== locale) ?? locale;

  return (
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(locale, dict.meta.description)) }}
        />
        <Providers>
          <a
            href="#main"
            className="bg-primary text-primary-foreground sr-only z-50 rounded-md px-3 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            {dict.nav.skip}
          </a>
          <SiteNav locale={locale} otherLocale={otherLocale} labels={dict.nav} />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <SiteFooter dict={dict} />
          <CommandMenu
            locale={locale}
            otherLocale={otherLocale}
            labels={dict.command}
            nav={dict.nav}
            projects={projects.map(({ slug, name }) => ({ slug, name }))}
            email={profile.email}
            resume={profile.resume}
            copiedMessage={dict.contact.copied}
            copyFailedMessage={dict.contact.copyFailed}
          />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
