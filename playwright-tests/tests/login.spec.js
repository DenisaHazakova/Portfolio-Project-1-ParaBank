import { test, expect } from "@playwright/test";
import {registerNewUser} from "../utils/auth.js";

test("login created user", async ({ page }) => {
await page.goto("https://parabank.parasoft.com/parabank/index.htm", {
    // wait for page content to be loaded
    waitUntil: "domcontentloaded",
  });


  // Logic behind
  
  // Repeat registration procedure to create a new user - parasoft Bank has time limited 
  // session for registered users, so we need to create a new user each time we run the test
// 1. Registration

//click the button Register to submit the form
  await page.getByRole("link", { name: "Register" }).click();

  // Verify that the registration page is displayed by checking the URL
  await expect(page).toHaveURL(/register\.htm/);

  // Fill in the registration form with user data
  const userData = await registerNewUser(page);

  // Submit the registration form by clicking the Register button
  await page.getByRole("button", { name: "Register" }).click();

  // 2. // Verify user registration by checking the welcome message with username is displayed
  await expect(page.locator('[class="title"]')).toHaveText(`Welcome ${userData.userName}`);

// 3. Log out registered user
await page.getByRole("link", { name: "Log Out" }).click();
// Verify that the user is logged out by checking the URL
await expect(page).toHaveURL(/index\.htm/);
// 4. Log in with registered user credentials
await page.locator('[name="username"]').fill(userData.userName);
await page.locator('[name="password"]').fill(userData.password);
await page.getByRole("button", { name: "Log In" }).click();
// 5. Verify that the user is logged in by checking the URL and welcome message
await expect(page).toHaveURL(/overview\.htm/);
// 6. Log out user
await page.getByRole("link", { name: "Log Out" }).click();
// 7. Verify that the user is logged out by checking the URL
await expect(page).toHaveURL(/index\.htm/);
})
