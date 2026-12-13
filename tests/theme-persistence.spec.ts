import { expect, test } from "@playwright/test";

test.use({ video: "on" });

test("remembers the selected theme after a reload", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Toggle dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(
    page.getByRole("button", { name: "Toggle dark theme" }),
  ).toHaveText("☀️");
});
