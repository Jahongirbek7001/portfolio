import { locale as rootLocale } from "next/root-params";
import { notFound } from "next/navigation";
import en from "./dictionaries/en.json";
import { isLocale, type Locale } from "./config";

export type Dictionary = typeof en;

const loaders: Record<Locale, () => Promise<Dictionary>> = {
  en: async () => en,
  uz: () => import("./dictionaries/uz.json").then((module) => module.default),
};

export async function getLocale(): Promise<Locale> {
  const value = await rootLocale();
  if (!isLocale(value)) notFound();
  return value;
}

export async function getDictionary(): Promise<{ locale: Locale; dict: Dictionary }> {
  const locale = await getLocale();
  return { locale, dict: await loaders[locale]() };
}

/** For route handlers (e.g. OG images), where root params are not yet available. */
export async function getDictionaryFor(value: string): Promise<Dictionary> {
  if (!isLocale(value)) notFound();
  return loaders[value]();
}
