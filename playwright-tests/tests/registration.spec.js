// title
// actions

import { test, expect } from "@playwright/test";
import {generateUserData} from "../utils/userData.js";

test("register new user", async ({ page }) => {
  await page.goto("https://parabank.parasoft.com/parabank/index.htm", {
    // wait for page content to be loaded
    waitUntil: "domcontentloaded",
  });

  // Use the visible link name because ParaBank adds a dynamic JSESSIONID to the href.
  // use method getByrole to find the link with name Register
  // exact ensures that the link name is exactly "Register" and not a partial match
  await page.getByRole("link", { name: "Register", exact: true }).click();

  await expect(page).toHaveURL(/register\.htm/);
// Verifies that the browser URL now contains register.htm
  const userData = await generateUserData();

// find the input First Name and fill it with the generated first name
  await page.locator('input[id="customer.firstName"]').fill(userData.firstName);

  // find input Last Name and fill it with generated last name
await page.locator('[id="customer.lastName"]').fill(userData.lastName);

  // find input Address and fill it with generated address
  await page.locator('[id="customer.address.street"]').fill(userData.address);

  // find input City and fill it with generated city
  await page.locator('[id="customer.address.city"]').fill(userData.city);

  // find input State and fill it with generated state
  await page.locator('[id="customer.address.state"]').fill(userData.state);

  // find input Zip Code and fill it with generated zip code
  await page.locator('[id="customer.address.zipCode"]').fill(userData.zipCode);

  // find input Phone Number and fill it with generated phone number
  await page.locator('[id="customer.phoneNumber"]').fill(userData.phone);

  // find input SSN and fill it with generated SSN
  await page.locator('[id="customer.ssn"]').fill(userData.SSN);

  // find input Username and fill it with generated username
  await page.locator('[id="customer.username"]').fill(userData.userName);

  // find input Password and fill it with generated password
  await page.locator('[id="customer.password"]').fill(userData.password);

  // find input Repeated Password and fill it with generated password
  await page.locator('#repeatedPassword').fill(userData.password);

  //click the button Register to submit the form
  await page.getByRole('button', { name: 'Register' }).click();

  // get screenshot
  await page.screenshot({ path: "screenshots/registration.png", fullPage: true });

  // Check welcome message with username is displayed
  await expect(page.locator('[class="title"]')).toHaveText(`Welcome ${userData.userName}`);

  // Log out by clicking the Log Out link
  await page.getByRole('link', { name: 'Log Out' }).click();

  // Verify that the user is logged out by checking the URL
  await expect(page).toHaveURL(/index\.htm/);
  // await page.close();
});

