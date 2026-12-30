import { test, expect } from "@playwright/test";

test("Validate Product Web Table", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  await expect(
    page.getByRole("heading", { name: "Automation Testing Practice" }),
  ).toBeVisible();

  const prodTable = page.locator("table[name='BookTable']");
  await expect(prodTable).toBeVisible();

  // Get table headers
  const headers = await prodTable
    .locator("tr")
    .first()
    .locator("th")
    .allInnerTexts();

  const colIndex = headers.indexOf("BookName");
  const priceIndex = headers.indexOf("Price");

  // Locate only data rows
  const rows = prodTable.locator("tbody tr:has(td)");
  const count = await rows.count();

  console.log(`Number of Rows: ${count}`);

  // Print all book names
  for (let i = 0; i < count; i++) {
    const bookName = await rows.nth(i).locator("td").nth(colIndex).innerText();

    console.log(bookName);
  }

  // Get first product price
  const firstProductPrice = await rows
    .first()
    .locator("td")
    .nth(priceIndex)
    .innerText();

  console.log(`First Product Price: ${firstProductPrice}`);

  // Find a particular product
  const targetRow = rows.filter({ hasText: "Master In JS" });

  await expect(targetRow).toHaveCount(1);

  const targetPrice = await targetRow.locator("td").nth(priceIndex).innerText();

  console.log(`Master In JS Price: ${targetPrice}`);

  // Validate first product name
  await expect(rows.first().locator("td").nth(colIndex)).toHaveText(
    "Learn Selenium",
  );
});
