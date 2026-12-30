import { test, expect } from "@playwright/test";

test("day 4 assignment 1", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc/#/");
  await expect(page.locator(".header")).toHaveText("todos");

  await expect(page.locator(".new-todo")).toBeEnabled();

  const inputBox = page.getByPlaceholder("What needs to be done?");
  await inputBox.fill("first task");
  await inputBox.press("Enter");
  await inputBox.fill("second task");
  await inputBox.press("Enter");
  await inputBox.fill("third task");
  await inputBox.press("Enter");
  await inputBox.fill("fourth task");
  await inputBox.press("Enter");
  await inputBox.fill("fifth task");
  await inputBox.press("Enter");

  const todos = page.getByTestId("todo-title");

  await expect(todos.first()).toHaveText("first task");
  await expect(todos.nth(1)).toHaveText("second task");
  await expect(todos.nth(2)).toHaveText("third task");
  await expect(todos.nth(3)).toHaveText("fourth task");
  await expect(todos.nth(4)).toHaveText("fifth task");

  await expect(todos).toHaveCount(5);

  await expect(page).toHaveURL("https://demo.playwright.dev/todomvc/#/");
});

test.describe("day 4 assignment 2",  () => {
  test("validate hard assertions", async ({ page }) => {
    await page.goto("https://demo.playwright.dev/todomvc/#/");
    await expect(page.getByRole("heading", { name: "todos" })).toBeVisible();

    await expect(page.locator(".new-todo")).toBeEnabled();

    const inputBox = page.getByPlaceholder("What needs to be done?");
    const tasks = [
      "first task",
      "second task",
      "third task",
      "fourth task",
      "fifth task",
    ];

    for (let task of tasks) {
      await inputBox.fill(task);
      await inputBox.press("Enter");
    }

    const todos = page.getByTestId("todo-title");

    await expect(todos).toHaveText(tasks);

    await expect(todos).toHaveCount(5);

    await expect(page).toHaveURL("https://demo.playwright.dev/todomvc/#/");
  });

  test("validate soft assertions", async ({ page }) => {
    await page.goto("https://demo.playwright.dev/todomvc/#/");
    await expect
      .soft(page.getByRole("heading", { name: "todos" }))
      .toBeVisible();

    await expect(page.locator(".new-todo")).toBeEnabled();

    const inputBox = page.getByPlaceholder("What needs to be done?");
    const tasks = [
      "first task",
      "second task",
      "third task",
      "fourth task",
      "fifth task",
    ];

    for (let task of tasks) {
      await inputBox.fill(task);
      await inputBox.press("Enter");
    }

    const todos = page.getByTestId("todo-title");

    await expect(todos).toHaveText(tasks);

    await expect(todos).toHaveCount(5);

    await expect(page).toHaveURL("https://demo.playwright.dev/todomvc/#/");
  });

  test("day 4 assignment 3", async ({ page }) => {
    await page.goto("https://demo.playwright.dev/todomvc/#/");
    // await page.waitForURL("https://demo.playwright.dev/todomvc/#/", {
    //   timeout: 10000,
    // });

    const inputBox = page.getByPlaceholder("What needs to be done?");
    const tasks = ["first task", "second task", "third task"];

    for (let task of tasks) {
      await inputBox.fill(task);
      await inputBox.press("Enter");
    }

    const todos = page.getByTestId("todo-title");

    await expect(todos).toHaveText(tasks);

    const check = page.getByLabel("Toggle Todo");
    await check.nth(1).check();
    await expect(check.nth(1)).toBeChecked({ timeout: 2000 });

    const completedTask = page
      .locator(".todo-list li")
      .filter({ hasText: "second task" });
    await expect(completedTask).toHaveClass(/completed/);

    await page.getByLabel("Delete").nth(1).click();
    await expect(page.getByTestId("todo-count")).toContainText("2");
  });
});
