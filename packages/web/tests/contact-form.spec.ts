import { test, expect } from "@playwright/test";

test.describe("Contact Form", () => {
  test("should submit the contact form", async ({ page }) => {
    await page.goto("/contact");

    await page.fill('input[name="name"]', "Test User");
    await page.fill('input[name="email"]', "test@example.com");
    await page.fill('textarea[name="message"]', "This is a test message.");

    // For the purpose of this test, we assume the hCaptcha is completed.
    // In a real-world scenario, you would need to handle the hCaptcha.
    // For testing, you can use a test sitekey that always passes.
    // Here, we will just click the submit button.

    await page.click('button[type="submit"]');

    await expect(page.locator("p.text-green-500")).toContainText(
      "Form submitted successfully!"
    );
  });
});
