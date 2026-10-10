import AxeBuilder from "@axe-core/playwright";
import type { Result } from "axe-core";
import { test, expect } from "./fixtures";

const PAGES = ["/en", "/uz", "/en/work/maryam"] as const;
const THEMES = ["dark", "light"] as const;

function describeViolations(violations: Result[]): string[] {
  return violations.map(
    (violation) =>
      `[${violation.impact}] ${violation.id} (${violation.nodes.length} nodes): ${violation.help}; e.g. ` +
      violation.nodes
        .slice(0, 3)
        .map((node) => `${node.target.join(" ")} :: ${node.any[0]?.message ?? node.failureSummary ?? ""}`)
        .join(" | "),
  );
}

test.describe("accessibility (axe)", () => {
  // Scroll-driven reveals start at opacity 0; reduced motion renders the final state so contrast is measured on real colors.
  test.use({ reducedMotion: "reduce" });

  for (const theme of THEMES) {
    for (const path of PAGES) {
      test(`${path} in ${theme} theme has no serious or critical violations`, async ({ page }) => {
        await page.addInitScript((value) => window.localStorage.setItem("theme", value), theme);
        await page.goto(path);
        await page.waitForLoadState("networkidle");
        await expect(page.locator("html")).toHaveClass(theme === "dark" ? /\bdark\b/ : /^(?!.*\bdark\b)/);
        // Let CSS intro animations (line-up / fade-up) settle.
        await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== "running"));

        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
        const blocking = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");

        expect(describeViolations(blocking)).toEqual([]);
      });
    }
  }
});
