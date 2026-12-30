import { instant } from "@next/playwright";

import { expect, test } from "./fixtures";

// The site is a single page without links to other routes, so there is no client navigation to test.
test.describe("Home page (/)", () => {
  test("is instant on an initial page load", async ({ page, baseURL }) => {
    await instant(
      page,
      async () => {
        await page.goto("/");
        await expect(
          page.getByRole("heading", { level: 1, name: "Abandoned by Mithila" }),
        ).toBeVisible();
        // The graves come from Sanity, so this fails if they ever stop being prerendered.
        await expect(
          page.getByRole("listitem").first().getByRole("heading", { level: 2 }),
        ).toBeVisible();
      },
      { baseURL },
    );
  });

  test("is instant on a reload", async ({ page }) => {
    await page.goto("/");

    await instant(page, async () => {
      await page.reload();
      await expect(
        page.getByRole("listitem").first().getByRole("heading", { level: 2 }),
      ).toBeVisible();
    });
  });
});
