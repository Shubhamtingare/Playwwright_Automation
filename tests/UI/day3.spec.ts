import { test, expect } from "@playwright/test";

test("Validate browser actions", async ({ page }) => {
  //Navigate to URL
  await page.goto(
    "https://testautomationpractice.blogspot.com/?utm_source=chatgpt.com",
  );
  await expect(page.getByText("Automation Testing Practice")).toBeVisible();

  //Data Entry Form
  await page.getByPlaceholder("Enter Name").fill("Shubham");
  await page.getByPlaceholder("Enter EMail").fill("s23@gmail.com");
  await page.getByPlaceholder("Enter Phone").fill("9876543210");
  await page.locator("#textarea").fill("Hinjewadi, Pune");
  await page.getByPlaceholder("Enter Name").clear();
  await page.getByPlaceholder("Enter Name").fill("Shubham");

  await page.getByRole("radio", { name: "Male", exact: true }).check();
  await expect(
    page.getByRole("radio", { name: "Male", exact: true }),
  ).toBeChecked();
  await page.getByRole("checkbox", { name: "sunday" }).click();
  await expect(page.getByRole("checkbox", { name: "sunday" })).toBeChecked();
  await page.getByRole("checkbox", { name: "tuesday" }).click();
  await expect(page.getByRole("checkbox", { name: "tuesday" })).toBeChecked();
  await page.getByRole("checkbox", { name: "thursday" }).click();
  await expect(page.getByRole("checkbox", { name: "thursday" })).toBeChecked();

  await page.getByLabel("Country:").selectOption("uk");
  await expect(page.getByLabel("Country:")).toHaveValue("uk");
  await page.getByLabel("Colors:").selectOption("red");
  await expect(page.getByLabel("Colors:")).toHaveValue("red");
  await page.getByLabel("Sorted List:").selectOption("cat");
  await expect(page.getByLabel("Sorted List:")).toHaveValue("cat");

  //Date Picker
  await page.locator("#datepicker").click();
  await page.locator(".ui-icon-circle-triangle-w").click();
  const calendar = await page.locator(".ui-datepicker-calendar");
  await calendar.getByRole("link", { name: "21", exact: true }).click();

  await page.locator("//input[@id='txtDate']").click();
  await calendar.getByRole("link", { name: "17", exact: true }).click();

  await page.getByPlaceholder("Start Date").fill("10-10-2001");
  await page.getByPlaceholder("End Date").fill("10-10-2001");
  await page.locator("//button[@class='submit-btn']").click();

  //File Upload
  await page
    .locator("#singleFileInput")
    .setInputFiles(
      "C:\\Users\\shubh\\OneDrive\\Desktop\\Switch preparation\\Shubham_Tingare_QA_Automation_2YOE.pdf",
    );

  const singleFileForm = await page.locator("#singleFileForm");
  await singleFileForm.locator("//button[@type='submit']").click();
  await expect(page.locator("#singleFileStatus")).toContainText(
    "Single file selected",
  );

  const multipleFilesForm = await page.locator("#multipleFilesForm");
  await page
    .locator("#multipleFilesInput")
    .setInputFiles([
      "D:/Downloads/Shubham_Updated_Resume (4).pdf",
      "D:/Downloads/Shubham_Updated_Resume (3).pdf",
    ]);
  await multipleFilesForm.locator("//button[@type='submit']").click();
  await expect(page.locator("#multipleFilesStatus")).toContainText(
    "Multiple files selected",
  );

  //Web Table Handling
  const rows = page.locator("//table[@name='BookTable']//tbody//tr");
  const rowCount = await rows.count();
  for (let i = 0; i < rowCount; i++) {
    const data = await rows.nth(i).locator("td").allTextContents();
    console.log(data);
  }

  //Simple alert
  page.once("dialog", async (dialog) => {
    expect(dialog.message()).toBe("I am an alert box!");
    await dialog.accept();
  });
  await page.locator("#alertBtn").click();

  //Confirm alert
  page.once("dialog", async (dialog) => {
    expect(dialog.message()).toBe("Press a button!");

    await dialog.dismiss();
  });
  await page.locator("#confirmBtn").click();

  //prompt alert
  page.once("dialog", async (dialog) => {
    await dialog.accept("Shubham Tingare");
  });
  await page.locator("#promptBtn").click();
  expect(await page.locator("#demo").textContent()).toBe(
    "Hello Shubham Tingare! How are you today?",
  );

  await page.locator("#input1").fill("bsh bsdjb bvhjsbc sdhcjsdc bvjhs");
  await page.locator("#btn1").click();
  await page.locator("#input2").fill("nskcn sbcskh bvhjsbc sdhcjsdc bvjhs");
  await page.locator("#btn2").click();
  await page.locator("#input3").fill("bdbca hjsbc sdhcjsdc bvjhs");
  await page.locator("#btn3").click();

  await page.locator("#draggable").dragTo(page.locator("#droppable"));
  await expect(page.getByText("Dropped!")).toHaveText("Dropped!");

  await page.getByRole("button", { name: "Copy Text" }).dblclick();
  await page.locator(".dropbtn").hover();
  const dropdownContent = await page.locator(".dropdown-content");
  await dropdownContent.getByRole("link", { name: "Mobiles" }).click();
  await page.locator(".start").click();
  await page.locator(".stop").click();

  //slider
  await page.pause();
  const leftSlider = await page
    .locator("//span[@class='ui-slider-handle ui-corner-all ui-state-default']")
    .first();
  const bb = await leftSlider.boundingBox();
  if (bb) {
    await page.mouse.move(bb?.x + bb?.width / 2, bb?.y + bb.height / 2);
    await page.mouse.down();
    await page.mouse.move(bb?.x + 10, bb?.y + bb.height / 2);
    await page.mouse.up();
  }

  const rightSlider = await page.locator("span.ui-slider-handle").nth(1);
  const bb2 = await rightSlider.boundingBox();
  if (bb2) {
    await page.mouse.move(bb2.x + bb2.width / 2, bb2.y + bb2.height / 2);
    await page.mouse.down();
    await page.mouse.move(bb2.x - 10, bb2.y + bb2.height / 2);
    await page.mouse.up();
  }
});
