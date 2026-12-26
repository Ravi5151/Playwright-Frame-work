const { test, expect } = require("@playwright/test");

test("Optimized code", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.getByPlaceholder("email@example.com").fill("testaccont@gmail.com");
  await page.getByPlaceholder("enter your passsword").fill("Jyotsna9924#");
  await page.getByRole("button", { name: "Login" }).click();
  await page.locator(".card").first().waitFor();
  await page
    .locator(".card")
    .filter({ hasText: "ZARA COAT 3" })
    .getByRole("button", { name: " Add To Cart" })
    .click();

  await page
    .getByRole("listitem")
    .getByRole("button", { name: "Cart" })
    .click();

  await page.locator("div li").first().waitFor();
  await expect(page.getByText("ZARA COAT 3")).toBeVisible();
  await page.getByRole("button", { name: "Checkout" }).click();
  await page.getByPlaceholder("Select Country").pressSequentially("ind");
  await page.getByRole("button", { name: "India" }).nth(1).click();
  await page.getByText("Place Order ").click();
  await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();
  const order = await page
    .locator('label[class = "ng-star-inserted"]')
    .textContent();
  const orderNumber = order.split("|")[1].trim();

  console.log(orderNumber);
  await page.getByText(" Orders History Page ", { exact: true }).click();
  await page.locator("tbody tr").first().waitFor();
  await page
    .locator("tbody tr")
    .filter({ hasText: orderNumber })
    .getByRole("button", { name: "View" })
    .click();
  await expect(page.locator(".col-text")).toHaveText(orderNumber);
});
