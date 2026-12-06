import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...projects.map((project) => `/work/${project.slug}`)];

  return paths.map((path) => ({
    url: `${profile.siteUrl}/en${path}`,
    alternates: {
      languages: Object.fromEntries(locales.map((locale) => [locale, `${profile.siteUrl}/${locale}${path}`])),
    },
  }));
}
