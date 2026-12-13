import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

test("keeps menu and cart controls usable on a mobile viewport", async ({
  page,
}) => {
  await page.goto("/");

  const margherita = page.locator(".menu-item").filter({
    has: page.getByRole("heading", { name: "Margherita Pizza", exact: true }),
  });
  await expect(margherita).toBeVisible();
  await margherita.getByRole("button", { name: "+" }).click();

  await expect(page.locator("#total-items")).toHaveText("1");
  await page.getByLabel("Your Name:").fill("E2E mobile");
  await expect(
    page.getByRole("button", { name: "Place Order" }),
  ).toBeEnabled();
});
