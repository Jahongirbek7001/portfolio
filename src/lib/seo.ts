import type { Locale } from "@/i18n/config";
import { profile } from "@/content/profile";

export function personJsonLd(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: `${profile.siteUrl}/${locale}`,
    email: `mailto:${profile.email}`,
    jobTitle: "Frontend & Mobile Engineer",
    description,
    worksFor: { "@type": "Organization", name: "Steppe Venture Builders" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Tashkent State Technical University" },
    address: { "@type": "PostalAddress", addressLocality: "Tashkent", addressCountry: "UZ" },
    sameAs: profile.socials.map((social) => social.href),
  };
}
