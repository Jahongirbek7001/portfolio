import { test, expect, dictionaries, locales, projects, nextProject } from "./fixtures";

test.describe("locale redirect", () => {
  test("redirects / to /en for an English browser", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("redirects / to /uz when Accept-Language prefers Uzbek", async ({ browser, baseURL }) => {
    const context = await browser.newContext({
      baseURL,
      locale: "uz-UZ",
      extraHTTPHeaders: { "Accept-Language": "uz-UZ,uz;q=0.9,en;q=0.5" },
    });
    const page = await context.newPage();

    await page.goto("/");

    await expect(page).toHaveURL(/\/uz$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "uz");
    await context.close();
  });

  test("responds to / with a temporary redirect", async ({ request }) => {
    const response = await request.get("/", {
      maxRedirects: 0,
      headers: { "Accept-Language": "uz" },
    });

    expect(response.status()).toBe(307);
    expect(response.headers()["location"]).toMatch(/\/uz$/);
  });
});

for (const locale of locales) {
  test.describe(`home page (${locale})`, () => {
    test("renders the hero heading", async ({ page }) => {
      await page.goto(`/${locale}`);

      await expect(page.getByRole("heading", { level: 1 })).toContainText("Jahongir");
    });

    test("lists all five projects linking to their case studies", async ({ page }) => {
      await page.goto(`/${locale}`);
      const work = page.locator("#work");

      await expect(work.getByRole("heading", { level: 3 })).toHaveText(projects.map((p) => p.name));
      for (const project of projects) {
        await expect(work.locator(`a[href="/${locale}/work/${project.slug}"]`)).toHaveCount(1);
      }
    });
  });

  test.describe(`case studies (${locale})`, () => {
    for (const project of projects) {
      test(`${project.slug} returns 200 and links to the next project`, async ({ page }) => {
        const next = nextProject(project.slug);

        const response = await page.goto(`/${locale}/work/${project.slug}`);

        expect(response?.status()).toBe(200);
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(project.name);
        const nextLink = page.getByRole("link", { name: new RegExp(dictionaries[locale].caseStudy.next) });
        await expect(nextLink).toHaveAttribute("href", `/${locale}/work/${next.slug}`);
      });
    }
  });

  test(`unknown slug renders the localized 404 page (${locale})`, async ({ page }) => {
    // A fresh slug every run: only the first request for an unseen slug exposes a soft-404 (200) response.
    const slug = `missing-${Date.now().toString(36)}-${test.info().project.name}`;

    const response = await page.goto(`/${locale}/work/${slug}`);

    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(dictionaries[locale].notFound.title);
    await expect(page.getByRole("link", { name: dictionaries[locale].notFound.back })).toHaveAttribute(
      "href",
      `/${locale}`,
    );
  });
}

test("following Next project navigates to the next case study", async ({ page }) => {
  await page.goto("/en/work/bunyod");

  await page.getByRole("link", { name: /Next project/ }).click();

  await expect(page).toHaveURL(/\/en\/work\/maryam$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Maryam");
});
