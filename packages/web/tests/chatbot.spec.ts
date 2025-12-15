import { test, expect } from "@playwright/test";

test.describe("Chatbot", () => {
  test("should interact with the chatbot", async ({ page }) => {
    await page.goto("/");

    await page.click('button:has-text("Chat")');
    await expect(page.locator("h3.text-lg")).toContainText("Chat with us");

    await page.click('button:has-text("Quick Questions")');
    await expect(page.locator(".flex-grow")).toContainText(
      "You've selected: Quick Questions"
    );

    await page.fill('input[type="text"]', "What is your name?");
    await page.click('button:has-text("Send")');
    await expect(page.locator(".flex-grow")).toContainText(
      "What is your name?"
    );
  });
});
