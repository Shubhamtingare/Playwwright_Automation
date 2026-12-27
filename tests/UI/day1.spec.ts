import { test, expect } from "@playwright/test";

test("verify google page", async ({ page }) => {
  await page.goto("https://www.google.com/");
  const searchBox = await page.getByRole("combobox");
  await searchBox.fill("Playwright");
  await searchBox.press("Enter");

  
});
