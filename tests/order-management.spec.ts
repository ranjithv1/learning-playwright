import { expect, test, type Page } from "@playwright/test";

async function addMenuItem(page: Page, name: string) {
  const menuItem = page.locator(".menu-item").filter({
    has: page.getByRole("heading", { name, exact: true }),
  });

  await expect(menuItem).toBeVisible();
  await menuItem.getByRole("button", { name: "+" }).click();
}

async function placeOrder(page: Page, customer: string, item: string) {
  await addMenuItem(page, item);
  await page.getByLabel("Your Name:").fill(customer);

  const responsePromise = page.waitForResponse(
    (response) =>
      response.url().endsWith("/api/orders") &&
      response.request().method() === "POST",
  );
  await page.getByRole("button", { name: "Place Order" }).click();

  const response = await responsePromise;
  expect(response.ok()).toBeTruthy();
  const body = (await response.json()) as {
    success: boolean;
    data: { id: string | number };
  };
  expect(body.success).toBe(true);

  const orderId = String(body.data.id);
  await expect(page.locator("#notification")).toContainText(
    `Order placed successfully! Order ID: ${orderId}`,
  );
  return orderId;
}

async function lookUpOrder(page: Page, orderId: string) {
  await page.getByLabel("Order ID:").fill(orderId);
  await page.getByRole("button", { name: "Look Up Order" }).click();
  await expect(page.locator("#order-details")).toBeVisible();
}

test("places, retrieves, and updates orders", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".menu-item").first()).toBeVisible();

  const deliveredCustomer = `E2E delivered ${Date.now()}`;
  const deliveredOrderId = await placeOrder(
    page,
    deliveredCustomer,
    "Margherita Pizza",
  );
  await expect(page.locator("#total-items")).toHaveText("0");
  await expect(page.locator("#order-details")).toContainText(deliveredCustomer);

  await page.getByRole("button", { name: "Mark as Delivering" }).click();
  await expect(page.locator(".status-badge")).toHaveText("DELIVERING");
  await page.getByRole("button", { name: "Mark as Delivered" }).click();
  await expect(page.locator(".status-badge")).toHaveText("DELIVERED");

  await page.reload();
  await lookUpOrder(page, deliveredOrderId);
  await expect(page.locator("#order-details")).toContainText(deliveredCustomer);
  await expect(page.locator("#order-details")).toContainText("Margherita Pizza");
  await expect(page.locator(".status-badge")).toHaveText("DELIVERED");

  const canceledCustomer = `E2E canceled ${Date.now()}`;
  const canceledOrderId = await placeOrder(
    page,
    canceledCustomer,
    "Vegetarian Delight",
  );
  await page.getByRole("button", { name: "Cancel Order" }).click();
  await expect(page.locator(".status-badge")).toHaveText("CANCELED");

  await page.reload();
  await lookUpOrder(page, canceledOrderId);
  await expect(page.locator("#order-details")).toContainText(canceledCustomer);
  await expect(page.locator(".status-badge")).toHaveText("CANCELED");
});
