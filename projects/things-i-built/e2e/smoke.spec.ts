import { expect, test } from "@playwright/test";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

test.describe("portfolio smoke", () => {
  test("home renders hero and projects", async ({ page }) => {
    await page.goto(`${basePath}/`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/facts about me/i);
    await expect(page.getByRole("button", { name: /Funding Rate Radar: turn the pack around/i })).toBeVisible();
  });

  test("project filter keeps list visible", async ({ page }) => {
    await page.goto(`${basePath}/projects/`);
    await expect(page.getByTestId("projects-list")).toBeVisible();
    const ai = page.getByRole("button", { name: /^AI\b/i });
    if (await ai.isVisible()) {
      await ai.click();
      await expect(page.getByTestId("projects-list")).toBeVisible();
    }
  });

  test("case study opens", async ({ page }) => {
    await page.goto(`${basePath}/projects/funding-rate-radar/`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Funding Rate Radar");
    await expect(page.getByRole("heading", { name: "Problem" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Open the live page/i })).toBeVisible();
  });

  test("a pack turns around and links to its demo", async ({ page }) => {
    await page.goto(`${basePath}/`);
    await page.getByRole("button", { name: /Clipper: turn the pack around/i }).click();
    await expect(page.getByRole("link", { name: /Clipper: open the demo/i }).first()).toHaveAttribute(
      "href",
      /\/demos\/clipper\/$/,
    );
  });

  test("phone: projects open one by one and nothing scrolls sideways", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${basePath}/`);
    const row = page.locator("#projects").getByRole("button", { name: /Discipline\s*Calendar/i });
    await expect(row).toHaveAttribute("aria-expanded", "false");
    await row.click();
    await expect(row).toHaveAttribute("aria-expanded", "true");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("CV is reachable", async ({ request }) => {
    const res = await request.get(`${basePath}/cv.pdf`);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("pdf");
  });
});
