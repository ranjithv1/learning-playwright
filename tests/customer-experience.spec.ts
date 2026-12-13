import { expect, test } from "@playwright/test";

test("validates the cart and handles an unknown order lookup", async ({
  page,
}) => {
  await page.goto("/");
  const placeOrderButton = page.getByRole("button", { name: "Place Order" });
  await expect(placeOrderButton).toBeDisabled();

  await page.getByLabel("Your Name:").fill("E2E validation");
  await expect(placeOrderButton).toBeDisabled();

  const margherita = page.locator(".menu-item").filter({
    has: page.getByRole("heading", { name: "Margherita Pizza", exact: true }),
  });
  await margherita.getByRole("button", { name: "+" }).click();
  await expect(placeOrderButton).toBeEnabled();
  await page.locator(".cart-item").getByRole("button", { name: "Remove" }).click();
  await expect(placeOrderButton).toBeDisabled();
  await expect(page.locator("#total-items")).toHaveText("0");

  await page.getByLabel("Order ID:").fill(`missing-${Date.now()}`);
  await page.getByLabel("Order ID:").press("Enter");
  await expect(page.locator("#notification")).toContainText("Order not found");
  await expect(page.locator("#order-details")).toBeHidden();
});

