import { expect, test } from "@playwright/test";

test("blocks protected data for unauthenticated visitors", async ({ page }) => {
  await page.goto("/protected.html");

  await expect(page.getByRole("heading", { name: "Protected Area" })).toBeVisible();
  await expect(page.locator("#auth-required-msg")).toContainText(
    "only visible to logged-in users",
  );
  await expect(page.locator("#protected-data")).toBeEmpty();
});

test("rejects invalid credentials and allows staff to sign in and out", async ({
  page,
}) => {
  await page.goto("/login.html");

  await page.getByLabel("Username:").fill("invalid-user");
  await page.getByLabel("Password:").fill("invalid-password");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.locator("#login-error")).toBeVisible();
  await expect(page.locator("#login-error")).toHaveText(
    "Invalid username or password",
  );

  await page.getByLabel("Username:").fill("user");
  await page.getByLabel("Password:").fill("pass");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL(/\/protected\.html$/);
  await expect(page.getByRole("heading", { name: "Protected Area" })).toBeVisible();
  await expect(page.locator("#protected-data")).toContainText("Secret Recipes");

  await page.getByRole("button", { name: "Logout" }).click();
  await expect(page).toHaveURL(/\/login\.html$/);
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("auth_token")))
    .toBeNull();
});
