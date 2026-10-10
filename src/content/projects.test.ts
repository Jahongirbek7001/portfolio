import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { z } from "zod";
import { locales } from "@/i18n/config";
import { getNextProject, getProject, projects } from "./projects";
import { projectSlugs } from "./slugs";

const localizedText = z.object({ en: z.string().min(1), uz: z.string().min(1) });

const shot = z.object({
  src: z.string().startsWith("/work/"),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  kind: z.enum(["phone", "browser", "square"]),
  alt: localizedText,
});

const copy = z.object({
  tagline: z.string().min(1),
  summary: z.string().min(1),
  role: z.string().min(1),
  period: z.string().min(1),
  problem: z.string().min(1),
  contributions: z.array(z.string().min(1)).min(3),
  decisions: z.array(z.object({ title: z.string().min(1), body: z.string().min(1) })).min(2),
});

const project = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  year: z.string().regex(/^\d{4}$/),
  platform: z.enum(["web", "mobile", "web-mobile"]),
  brand: z.string().regex(/^#[0-9a-f]{6}$/i),
  stack: z.array(z.string().min(1)).min(3),
  links: z.array(z.object({ label: z.string().min(1), href: z.url() })),
  cover: z.array(shot).min(1).max(3),
  gallery: z.array(shot).min(1),
  copy: z.object({ en: copy, uz: copy }),
});

describe("projects content", () => {
  it.each(projects.map((p) => [p.slug, p] as const))("%s matches the content schema", (_, value) => {
    expect(() => project.parse(value)).not.toThrow();
  });

  it("lists every slug for the proxy, in order", () => {
    expect(projects.map((p) => p.slug)).toEqual([...projectSlugs]);
  });

  it("has unique slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("references images that exist in public/", () => {
    const missing = projects
      .flatMap((p) => [...p.cover, ...p.gallery])
      .map((s) => s.src)
      .filter((src) => !existsSync(join(process.cwd(), "public", src)));
    expect(missing).toEqual([]);
  });

  it("keeps list lengths equal across locales so layouts match", () => {
    for (const p of projects) {
      const [first, ...rest] = locales.map((locale) => p.copy[locale]);
      for (const other of rest) {
        expect(other.contributions.length, p.slug).toBe(first.contributions.length);
        expect(other.decisions.length, p.slug).toBe(first.decisions.length);
      }
    }
  });

  it("stages at most one browser and need at least one shot", () => {
    for (const p of projects) {
      expect(p.cover.filter((s) => s.kind === "browser").length, p.slug).toBeLessThanOrEqual(1);
      expect(
        p.cover.some((s) => s.kind !== "square"),
        p.slug,
      ).toBe(true);
    }
  });
});

describe("project lookup", () => {
  it("finds projects by slug", () => {
    expect(getProject("maryam")?.name).toBe("Maryam");
    expect(getProject("missing")).toBeUndefined();
  });

  it("wraps around to the first project after the last", () => {
    const last = projects[projects.length - 1];
    expect(getNextProject(last.slug)).toBe(projects[0]);
    expect(getNextProject(projects[0].slug)).toBe(projects[1]);
  });
});
