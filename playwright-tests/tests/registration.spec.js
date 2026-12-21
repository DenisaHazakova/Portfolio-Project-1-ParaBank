import { test, expect } from "@playwright/test";
import {registerNewUser} from "../utils/auth.js";

test("register new user", async ({ page }) => {
  
await page.goto("https://parabank.parasoft.com/parabank/index.htm", {
    // Wait for page content to be loaded
    waitUntil: "domcontentloaded",
  });

  // Click the button Register to submit the form
  await page.getByRole("link", { name: "Register" }).click();

  // Verify that the registration page is displayed by checking the URL
  await expect(page).toHaveURL(/register\.htm/);

  // Fill in the registration form with user data
  const userData = await registerNewUser(page);

  // Submit the registration form by clicking the Register button
  await page.getByRole("button", { name: "Register" }).click();

  // Check welcome message with username is displayed
  await expect(page.locator('[class="title"]')).toHaveText(`Welcome ${userData.userName}`);

  await page.close();
});

