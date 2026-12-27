import { test, expect } from "@playwright/test";

test("Verify To-Do page", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc/");
  await expect(page.getByRole("heading", { name: "todos" })).toBeVisible();

  const tasks = [
    "Learn Playwright",
    "Practice Playwright",
    "Prepare for SDET interview",
    "abc",
    "xyz",
  ];

  const todoBox = page.getByPlaceholder("What needs to be done?");
  for (const task of tasks) {
    await todoBox.fill(task);
    await todoBox.press("Enter");
  }
  await expect(page.getByTestId("todo-title")).toHaveText(tasks);
  const taskCount = await page.getByTestId("todo-title").count();
  console.log(taskCount);

  const firstTask = await page.getByTestId("todo-title").first().textContent();
  const secondTask = await page.getByTestId("todo-title").nth(1).textContent();
  console.log(firstTask);
  console.log(secondTask);

  const item = await page
    .getByTestId("todo-title")
    .filter({ hasText: "Practice Playwright" });
  await expect(item).toBeVisible();
});
