import type { Locator } from "@playwright/test";
import { test, expect, gotoHydrated } from "./fixtures";

/** Product of opacities up the ancestor chain: what the user actually perceives. */
async function effectiveOpacity(locator: Locator): Promise<number> {
  return locator.evaluate((element) => {
    let opacity = 1;
    for (let node: Element | null = element; node; node = node.parentElement) {
      opacity *= Number(getComputedStyle(node).opacity);
    }
    return opacity;
  });
}

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  for (const path of ["/en", "/uz", "/en/work/maryam"]) {
    test(`every heading on ${path} is fully visible without scrolling`, async ({ page }) => {
      await page.goto(path);
      const headings = page.locator("main h1, main h2, main h3");
      await expect(headings.first()).toBeVisible();

      const count = await headings.count();
      expect(count).toBeGreaterThan(1);
      for (let index = 0; index < count; index++) {
        const heading = headings.nth(index);
        await expect(heading).toBeVisible();
        await expect.poll(() => effectiveOpacity(heading), { message: await heading.innerText() }).toBe(1);
      }
    });
  }
});

test.describe("console health", () => {
  for (const path of ["/en", "/uz", "/en/work/maryam", "/uz/work/bunyod"]) {
    test(`${path} logs no errors`, async ({ page, consoleErrors }) => {
      await gotoHydrated(page, path);
      await page.mouse.wheel(0, 4000);
      await page.waitForLoadState("networkidle");

      expect(consoleErrors).toEqual([]);
    });
  }
});
