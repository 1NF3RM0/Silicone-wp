import { test, expect } from "@playwright/test";

test.describe("Pricing Page", () => {
  test("should update the estimated dev days in the configurator", async ({
    page,
  }) => {
    await page.goto("/pricing");

    await expect(page.locator("h3.text-2xl")).toContainText(
      "Estimated Dev Days: 11"
    );

    await page.click('button:has-text("React")');
    await expect(page.locator("h3.text-2xl")).toContainText(
      "Estimated Dev Days: 10"
    );

    await page.click('button:has-text("CRM")');
    await expect(page.locator("h3.text-2xl")).toContainText(
      "Estimated Dev Days: 13"
    );

    await page.click('button:has-text("Advanced")');
    await expect(page.locator("h3.text-2xl")).toContainText(
      "Estimated Dev Days: 16"
    );
  });
});
