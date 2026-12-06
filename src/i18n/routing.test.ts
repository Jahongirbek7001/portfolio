import { describe, expect, it } from "vitest";
import { localizedPath, negotiateLocale, pathnameLocale } from "./routing";

describe("negotiateLocale", () => {
  it("falls back to English without a header", () => {
    expect(negotiateLocale(null)).toBe("en");
    expect(negotiateLocale("")).toBe("en");
  });

  it("picks the highest-weighted supported language", () => {
    expect(negotiateLocale("ru-RU,ru;q=0.9,uz;q=0.8,en;q=0.7")).toBe("uz");
    expect(negotiateLocale("uz;q=0.3,en-US;q=0.9")).toBe("en");
  });

  it("matches regional variants by their primary subtag", () => {
    expect(negotiateLocale("uz-Latn-UZ")).toBe("uz");
  });

  it("ignores languages with zero or malformed weight", () => {
    expect(negotiateLocale("uz;q=0,en;q=0.5")).toBe("en");
    expect(negotiateLocale("uz;q=abc")).toBe("en");
  });

  it("falls back when nothing is supported", () => {
    expect(negotiateLocale("fr-FR,de;q=0.8")).toBe("en");
  });
});

describe("pathnameLocale", () => {
  it("reads the leading locale segment", () => {
    expect(pathnameLocale("/uz/work/maryam")).toBe("uz");
    expect(pathnameLocale("/en")).toBe("en");
  });

  it("returns undefined for unprefixed paths", () => {
    expect(pathnameLocale("/")).toBeUndefined();
    expect(pathnameLocale("/work/maryam")).toBeUndefined();
    expect(pathnameLocale("/english")).toBeUndefined();
  });
});

describe("localizedPath", () => {
  it("swaps the locale and keeps the rest of the path", () => {
    expect(localizedPath("/en/work/maryam", "uz")).toBe("/uz/work/maryam");
    expect(localizedPath("/uz", "en")).toBe("/en");
    expect(localizedPath("/en/", "uz")).toBe("/uz");
  });
});
