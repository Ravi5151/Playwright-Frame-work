const { test, expect } = require("@playwright/test");

const BaseURL = "https://eventhub.rahulshettyacademy.com/";

const credentials = {
  userName: "testaccont@gmail.com",
  password: "Jyotsna9924#",
};
let ticketIdFor1User;
let tikcetIdFor3Users;
const conecrt1 = "Hollywood Monsoon Night — Los Angeles";
const concert2 = "New Year Party Event 2027 - Kansas USA";

async function Login(page, email, password) {
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign In" }).click();
}

test("Eligility check for 1 ticket", async ({ page }) => {
  await page.goto(BaseURL);
  await Login(page, credentials.userName, credentials.password);
  await page.locator("#event-card").first().waitFor();
  //bokking concert for 1 users
  await page
    .locator("#event-card")
    .filter({ hasText: conecrt1 })
    .getByRole("link", { name: "Book Now" })
    .click();
  //await page.getByRole("button", { name: "+" }).dblclick();
  await page.getByLabel("Full Name").fill("Ravi");
  await page.getByLabel("Email").fill("abcd@gmail.com");
  await page.getByLabel("Phone Number").fill("+91 9515174733");
  await page.getByRole("button", { name: "Confirm Booking" }).click();
  ticketIdFor1User = await page.locator(".booking-ref").textContent();
  const referenceFirstword = ticketIdFor1User[0];
  console.log(referenceFirstword);
  expect(referenceFirstword).toBe(conecrt1[0]);

  //Navigating to My Bookings
  await page.getByRole("link", { name: "My Bookings" }).first().click();
  await expect(page).toHaveURL(`${BaseURL}bookings`);

  await page.locator("#booking-card").first().waitFor();
  await page
    .locator("#booking-card")
    .filter({ hasText: ticketIdFor1User })
    .getByRole("button", { name: "View Details" })
    .click();
  await expect(
    page
      .getByText("Tickets", { exact: true })
      .locator("..")
      .locator("span")
      .last(),
  ).toHaveText("1");
  await page
    .getByRole("button", { name: "Check eligibility for refund?" })
    .click();
  await expect(page.getByRole("status", { name: "Loading" })).toBeVisible();
  await expect(page.getByText("Eligible for refund.")).toBeVisible();
  await expect(page.getByRole("status", { name: "Loading" })).toBeHidden();
});

test("Eligility check for 3 tickets", async ({ page }) => {
  await page.goto(BaseURL);
  await Login(page, credentials.userName, credentials.password);
  await page.locator("#event-card").first().waitFor();
  //bokking concert for 3 users
  await page
    .locator("#event-card")
    .filter({ hasText: concert2 })
    .getByRole("link", { name: "Book Now" })
    .click();
  await page.getByRole("button", { name: "+" }).dblclick();
  await page.getByLabel("Full Name").fill("Ravi");
  await page.getByLabel("Email").fill("abcd@gmail.com");
  await page.getByLabel("Phone Number").fill("+91 9515174733");
  await page.getByRole("button", { name: "Confirm Booking" }).click();
  tikcetIdFor3Users = await page.locator(".booking-ref").textContent();
  const referenceFirstword = tikcetIdFor3Users[0];
  console.log(referenceFirstword);
  expect(referenceFirstword).toBe(concert2[0]);

  //Navigating to My Bookings
  await page.getByRole("link", { name: "My Bookings" }).first().click();
  await expect(page).toHaveURL(`${BaseURL}bookings`);
  await page.locator("#booking-card").first().waitFor();
  await page
    .locator("#booking-card")
    .filter({ hasText: tikcetIdFor3Users })
    .getByRole("button", { name: "View Details" })
    .click();
  await expect(
    page
      .getByText("Tickets", { exact: true })
      .locator("..")
      .locator("span")
      .last(),
  ).toHaveText("3");
  await page
    .getByRole("button", { name: "Check eligibility for refund?" })
    .click();
  await expect(page.getByRole("status", { name: "Loading" })).toBeVisible();
  await expect(page.getByText("Not eligible for refund.")).toBeVisible();
  await expect(page.getByRole("status", { name: "Loading" })).toBeHidden();
});
