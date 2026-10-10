import { defaultLocale, isLocale, type Locale } from "./config";

/** Picks the best supported locale from an Accept-Language header. */
export function negotiateLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;

  const ranked = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((param) => param.trim().startsWith("q="));
      return { language: tag.split("-")[0].toLowerCase(), weight: q ? Number(q.split("=")[1]) : 1 };
    })
    .filter(({ weight }) => Number.isFinite(weight) && weight > 0)
    .sort((a, b) => b.weight - a.weight);

  for (const { language } of ranked) {
    if (isLocale(language)) return language;
  }
  return defaultLocale;
}

export function pathnameLocale(pathname: string): Locale | undefined {
  const segment = pathname.split("/")[1] ?? "";
  return isLocale(segment) ? segment : undefined;
}

/** Swaps the leading locale segment of a pathname. */
export function localizedPath(pathname: string, locale: Locale): string {
  const [, , ...rest] = pathname.split("/");
  return `/${[locale, ...rest].filter(Boolean).join("/")}`;
}
