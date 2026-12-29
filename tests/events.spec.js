const { test, expect } = require("@playwright/test");

test("Booking event for the concert", async ({ page }) => {
  await page.goto("https://eventhub.rahulshettyacademy.com/login");
  await page.getByLabel("Email").fill("testaccont@gmail.com");
  await page.getByLabel("Password").fill("Jyotsna9924#");
  await page.getByRole("button", { name: "Sign In" }).click();
  await page.getByRole("button", { name: "Admin" }).click();
  await page.getByRole("link", { name: "Manage Events" }).first().click();
  await page.getByLabel("Title").waitFor();
  await page.getByLabel("Title").fill("New Year Party Event 2027 - Kansas USA");
  await page.locator("#category").selectOption("Festival");
  await page.getByLabel("City").fill("Kansas");
  await page.getByLabel("Venue").fill("Kansas City!");
  //await page.getByLabel("Event Date & Time").pressSequentially("31122026");
  await page.getByLabel("Price ($)").fill("2500");
  await page.getByLabel("Total Seats").fill("100");
  await page.getByLabel("Event Date & Time").fill("2026-12-31T22:30");
  await page.getByRole("button", { name: "+ Add Event" }).click();
  await page.getByRole("link", { name: "Home" }).click();

  await page.locator("#event-card").first().waitFor();
  let seatCountText = await page
    .locator(".text-emerald-600")
    .nth(1)
    .textContent();
  let seats = Number(seatCountText.split(" ")[0]);
  console.log("Old seat count - ", seats);
  await page
    .locator("#event-card")
    .filter({ hasText: "New Year Party Event 2027 - Kansas USA" })
    .getByRole("link", { name: "Book Now" })
    .click();

  await page.locator("span[class='text-indigo-700']").waitFor();
  let initialCount = Number(await page.locator("#ticket-count").textContent());
  console.log(initialCount);
  await page.getByRole("button", { name: "+" }).click();
  let increasedCount = Number(
    await page.locator("#ticket-count").textContent(),
  );
  expect(increasedCount).toBe(initialCount + 1);
  initialCount = increasedCount;
  console.log(increasedCount);
  await expect(page.locator("span[class='text-indigo-700']")).toHaveText(
    "$5,000",
  );
  await page.getByRole("button", { name: "+" }).click();
  increasedCount = Number(await page.locator("#ticket-count").textContent());
  console.log(increasedCount);
  expect(increasedCount).toBe(initialCount + 1);
  initialCount = increasedCount;
  await expect(page.locator("span[class='text-indigo-700']")).toHaveText(
    "$7,500",
  );
  await page.getByRole("button", { name: "−" }).dblclick();
  await expect(page.locator("span[class='text-indigo-700']")).toHaveText(
    "$2,500",
  );
  const finalCount = Number(await page.locator("#ticket-count").textContent());
  console.log(finalCount);
  await page.getByLabel("Full Name").fill("Ravi Vasamsetti");
  await page.getByLabel("Email").fill("vravi8734@gmail.com");
  await page.getByLabel("Phone Number").fill("+919515174733");
  await page.getByRole("button", { name: "Confirm Booking" }).click();
  await page.locator(".booking-ref").waitFor();
  await expect(page.getByText("Booking Confirmed! 🎉")).toBeVisible();
  const referenceNumber = await page.locator(".booking-ref").textContent();
  await page.getByRole("button", { name: "Browse More Events" }).click();
  await page.locator("#event-card").first().waitFor();
  seatCountText = await page.locator(".text-emerald-600").nth(1).textContent();
  const newSeatCount = Number(seatCountText.split(" ")[0]);
  console.log("New SeatCount - ", newSeatCount);
  expect(newSeatCount).toBe(seats - 1);
});
