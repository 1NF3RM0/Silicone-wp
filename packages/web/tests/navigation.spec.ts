import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("should navigate between pages", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Silicone Innovations/);

    await page.click('a:has-text("About")');
    await expect(page).toHaveURL("/about");
    await expect(page.locator("h1")).toContainText("About Silicone Innovations");

    await page.click('a:has-text("Contact")');
    await expect(page).toHaveURL("/contact");
    await expect(page.locator("h1")).toContainText("Contact Us");
  });
});
