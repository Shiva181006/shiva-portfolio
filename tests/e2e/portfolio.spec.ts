import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Shiva Kasaudhan Portfolio", () => {
  test("renders hero, sections, and zero horizontal overflow across viewports", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");

    await expect(
      page.getByRole("heading", {
        name: /Engineering Intelligent Digital Experiences/i,
      }),
    ).toBeVisible();

    const viewports = [
      { width: 360, height: 780 },
      { width: 390, height: 844 },
      { width: 768, height: 1024 },
      { width: 1024, height: 768 },
      { width: 1440, height: 900 },
      { width: 1920, height: 1080 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize(vp);
      await page.waitForTimeout(150);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      expect(overflow, `Horizontal overflow at ${vp.width}x${vp.height}`).toBe(
        false,
      );
    }

    expect(errors).toEqual([]);
  });

  test("opens project detail modal and validates contact form", async ({
    page,
  }) => {
    await page.goto("/");

    await page.getByRole("button", { name: /View Case Study/i }).first().click();
    await expect(
      page.getByRole("dialog").getByRole("heading", { name: "DocuCheck" }),
    ).toBeVisible();
    await page.keyboard.press("Escape");

    await page.getByRole("button", { name: /Send Message/i }).click();
    await expect(
      page.getByText(/Please enter at least 2 characters/i),
    ).toBeVisible();
  });

  test("passes automated accessibility checks", async ({ page }) => {
    await page.goto("/");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });
});
