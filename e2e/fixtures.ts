import { test as base, expect, type Page } from "@playwright/test";
import en from "../src/i18n/dictionaries/en.json";
import uz from "../src/i18n/dictionaries/uz.json";

export const dictionaries = { en, uz } as const;
export type Locale = keyof typeof dictionaries;
export const locales: readonly Locale[] = ["en", "uz"];

/** Mirrors src/content/projects.ts order; "Next project" wraps from the last back to the first. */
export const projects = [
  { slug: "doctr", name: "Doctr" },
  { slug: "maryam", name: "Maryam" },
  { slug: "ieltsneon", name: "IELTSNeon" },
  { slug: "bridge-ai", name: "Bridge AI" },
  { slug: "doctr-expert", name: "DOCTR.EXPERT" },
  { slug: "contentor", name: "Contentor AI" },
  { slug: "manzeel", name: "Manzeel" },
  { slug: "bunyod", name: "Bunyod" },
  { slug: "sokin", name: "Sokin" },
  { slug: "tradebridge", name: "TradeBridge" },
] as const;

export function nextProject(slug: string): (typeof projects)[number] {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

/** Vercel Analytics is only served on Vercel; locally its script 404s by design. */
const KNOWN_NOISE = [/\/_vercel\/insights\/script\.js/];

export function isKnownNoise(text: string): boolean {
  return KNOWN_NOISE.some((pattern) => pattern.test(text));
}

interface Fixtures {
  consoleErrors: string[];
}

export const test = base.extend<Fixtures>({
  consoleErrors: async ({ page }, provide) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() !== "error") return;
      const location = message.location().url ?? "";
      const text = `${message.text()} @ ${location}`;
      if (!isKnownNoise(text)) errors.push(text);
    });
    page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
    page.on("requestfailed", (request) => {
      if (!isKnownNoise(request.url())) errors.push(`requestfailed: ${request.url()}`);
    });
    await provide(errors);
  },
});

export { expect };

/** Waits until React has hydrated the client nav so click handlers are attached. */
export async function gotoHydrated(page: Page, path: string): Promise<void> {
  await page.goto(path);
  await page.waitForLoadState("networkidle");
}
