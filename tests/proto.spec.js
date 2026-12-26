const { test, expect } = require("@playwright/test");

test("Playwright Unique Locator", async ({ page }) => {
  //setting expect time outs
  const slowExpect = expect.configure({ timeout: 9000 });
  //setting testcase timeout
  test.setTimeout(80000);
  //setting action times outs as test case level
  page.setDefaultTimeout(10000);
  await page.goto("https://rahulshettyacademy.com/angularpractice/");
  await page.getByLabel("Check me out if you Love IceCreams!").check();
  await page.getByLabel("Employed").check();
  await expect(
    page.getByLabel("Check me out if you Love IceCreams!"),
  ).toBeChecked();
  await expect(page.getByLabel("Employed")).toBeChecked();
  await page.getByLabel("Gender").selectOption("Female", { timeout: 15000 });
  await page.pause();
  await page.getByRole("button", { name: "Submit" }).click();
  await page.getByText("The Form has been submitted successfully!.").click();
  await slowExpect(
    page.getByText("The Form has been submitted successfully!."),
  ).isVisible({ timeout: 15000 });
  await page.getByRole("link", { name: "Shop" }).click({ timeout: 15000 });
  await page.pause();

  await page
    .locator("app-card")
    .filter({ hasText: "Nokia Edge" })
    .getByRole("button")
    .click();
  await page.pause();
});
