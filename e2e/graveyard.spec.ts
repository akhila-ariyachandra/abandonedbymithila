import { expect, test } from "./fixtures";

test("searches the graves and keeps the search on reload", async ({ page }) => {
  await page.goto("/");

  const firstGrave = page.getByRole("listitem").first().getByRole("heading", { level: 2 });
  const title = await firstGrave.innerText();
  const search = page.getByRole("searchbox", { name: "Search the graveyard" });

  // Typing before hydration would be lost, so try again until the address follows.
  await expect(async () => {
    await search.fill("");
    await search.fill(title);
    await expect(page).toHaveURL((url) => url.searchParams.get("q") === title, { timeout: 1000 });
  }).toPass();
  await expect(page.getByRole("status")).toHaveText(/^\d+ of \d+ graves$/);
  await expect(page.getByRole("heading", { level: 2, name: title, exact: true })).toBeVisible();

  await page.reload();
  await expect(search).toHaveValue(title);
  await expect(page.getByRole("status")).toHaveText(/^\d+ of \d+ graves$/);
});

test("says so when no grave matches the search", async ({ page }) => {
  await page.goto("/?q=no-game-has-this-name");

  await expect(page.getByText("Nothing buried under that name.")).toBeVisible();
  await expect(page.getByRole("listitem")).toHaveCount(0);
});
