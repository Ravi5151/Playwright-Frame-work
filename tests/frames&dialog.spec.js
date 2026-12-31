const { test, expect } = require("@playwright/test");

test("frames & dialog handling", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  await page.goto("https://www.google.com/");
  await page.goBack();
  await page.goForward();
  await page.goBack();
  await expect(page.getByPlaceholder("Hide/Show Example")).toBeVisible();
  await page.getByRole("button", { name: "Hide" }).click();
  await expect(page.getByLabel("Hide/Show Example")).toBeHidden();
  await page.getByRole("button", { name: "Alert" }).click();
  page.on("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Confirm" }).click();
  page.on("dialog", (dialog) => dialog.dismiss());
  await page.getByRole("button", { name: "Mouse Hover" }).hover();
  const framePage = page.frameLocator("#courses-iframe");
  await framePage.getByRole("link", { name: "All Access plan" }).click();
  await expect(framePage.locator("tr th").first()).toBeVisible();
  await framePage.locator(".text h2").click();
  const textContent = await framePage.locator(".text h2").textContent();
  page.on("response", async (response) => {
    if (response.status() >= 500) {
      console.log("Failed URL:", response.url());
      console.log("Status:", response.status());
    }
  });
  console.log(textContent.split(" ")[1]);
});
