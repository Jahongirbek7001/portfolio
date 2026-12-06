import { test, expect, dictionaries, gotoHydrated } from "./fixtures";

const en = dictionaries.en;

test.describe("language toggle", () => {
  test("keeps the current case study when switching en -> uz", async ({ page }) => {
    await gotoHydrated(page, "/en/work/maryam");

    await page.getByRole("link", { name: en.nav.language }).click();

    await expect(page).toHaveURL(/\/uz\/work\/maryam$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "uz");
  });

  test("switches the home page uz -> en", async ({ page }) => {
    await gotoHydrated(page, "/uz");

    await page.getByRole("link", { name: dictionaries.uz.nav.language }).click();

    await expect(page).toHaveURL(/\/en$/);
  });
});

test.describe("theme toggle", () => {
  test("defaults to dark and flips to light and back", async ({ page }) => {
    await gotoHydrated(page, "/en");
    const html = page.locator("html");
    const toggle = page.getByRole("button", { name: en.nav.theme });
    await expect(html).toHaveClass(/\bdark\b/);

    await toggle.click();
    await expect(html).not.toHaveClass(/\bdark\b/);

    await toggle.click();
    await expect(html).toHaveClass(/\bdark\b/);
  });

  test("persists the chosen theme across reloads", async ({ page }) => {
    await gotoHydrated(page, "/en");
    await page.getByRole("button", { name: en.nav.theme }).click();
    await expect(page.locator("html")).not.toHaveClass(/\bdark\b/);

    await page.reload();

    await expect(page.locator("html")).not.toHaveClass(/\bdark\b/);
  });
});

test.describe("command palette", () => {
  test("opens with Ctrl+K and closes with Escape", async ({ page }) => {
    await gotoHydrated(page, "/en");

    await page.keyboard.press("Control+k");
    await expect(page.getByPlaceholder(en.command.placeholder)).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(page.getByPlaceholder(en.command.placeholder)).toBeHidden();
  });

  test("opens with Meta+K", async ({ page }) => {
    await gotoHydrated(page, "/en");

    await page.keyboard.press("Meta+k");

    await expect(page.getByPlaceholder(en.command.placeholder)).toBeVisible();
  });

  test("opens from the nav button", async ({ page }) => {
    await gotoHydrated(page, "/en");

    await page.getByRole("button", { name: en.nav.openMenu }).click();

    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByPlaceholder(en.command.placeholder)).toBeFocused();
  });

  test("filters to a project and navigates on Enter", async ({ page }) => {
    await gotoHydrated(page, "/en");
    await page.keyboard.press("Control+k");
    const input = page.getByPlaceholder(en.command.placeholder);

    await input.fill("Bridge");
    await expect(page.getByRole("option", { name: "Bridge AI" })).toBeVisible();
    await input.press("Enter");

    await expect(page).toHaveURL(/\/en\/work\/bridge-ai$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bridge AI");
    await expect(page.getByRole("dialog")).toBeHidden();
  });

  test("shows the empty state for a query with no match", async ({ page }) => {
    await gotoHydrated(page, "/en");
    await page.keyboard.press("Control+k");

    await page.getByPlaceholder(en.command.placeholder).fill("zzzzqqqq");

    await expect(page.getByText(en.command.empty)).toBeVisible();
  });
});

test.describe("copy email", () => {
  test.use({ permissions: ["clipboard-read", "clipboard-write"] });

  test("contact button copies the address and shows a toast", async ({ page }) => {
    await gotoHydrated(page, "/en");

    await page.locator("#contact").getByRole("button", { name: en.contact.copyEmail }).click();

    await expect(page.getByText(en.contact.copied)).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("xannazarovjahongir@gmail.com");
  });

  test("command palette action shows the same toast", async ({ page }) => {
    await gotoHydrated(page, "/en");
    await page.keyboard.press("Control+k");

    await page.getByRole("option", { name: new RegExp(en.command.copyEmail) }).click();

    await expect(page.getByText(en.contact.copied)).toBeVisible();
  });
});

test.describe("skip link", () => {
  test("is the first tab stop and moves focus into #main", async ({ page }) => {
    await gotoHydrated(page, "/en");

    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: en.nav.skip });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/#main$/);
    await expect(page.locator("#main")).toBeFocused();
  });
});
