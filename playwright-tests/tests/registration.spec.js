// title
// actions

import { test, expect } from "@playwright/test";
import {registerNewUser} from "../utils/auth.js";

test("register new user", async ({ page }) => {
  
await page.goto("https://parabank.parasoft.com/parabank/index.htm", {
    // wait for page content to be loaded
    waitUntil: "domcontentloaded",
  });

  //click the button Register to submit the form
  await page.getByRole("link", { name: "Register" }).click();

  // Verify that the registration page is displayed by checking the URL
  await expect(page).toHaveURL(/register\.htm/);

  // Fill in the registration form with user data
  const userData = await registerNewUser(page);

  // Submit the registration form by clicking the Register button
  await page.getByRole("button", { name: "Register" }).click();

  // get screenshot
  await page.screenshot({ path: "screenshots/registration.png", fullPage: true });

  // Check welcome message with username is displayed
  await expect(page.locator('[class="title"]')).toHaveText(`Welcome ${userData.userName}`);

  // // Log out by clicking the Log Out link
  // await page.getByRole('link', { name: 'Log Out' }).click();

  // // Verify that the user is logged out by checking the URL
  // await expect(page).toHaveURL(/index\.htm/);
  // await page.close();
});

