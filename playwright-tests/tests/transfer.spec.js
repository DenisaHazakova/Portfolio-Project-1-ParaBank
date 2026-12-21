// Same logic as registration.spec.js, but for transfer.spec.js
// Limited time, so we need to create a new user each time we run the test
// Because of the time limited session for registered users in parasoft Bank

import { test, expect } from "@playwright/test";
import { registerNewUser } from "../utils/auth.js";

test("Transfer funds between accounts", async ({ page }) => {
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
  await expect(page.locator('[class="title"]')).toHaveText(
    `Welcome ${userData.userName}`,
  );

  // Verify actual balance of default account
  await page.getByRole("link", { name: "Accounts Overview" }).click();
  const defaultAccountNumber = await page
    .locator('[id="accountTable"] tbody tr:first-child td:first-child a')
    .textContent();
  const defaultAccountBalance = await page
    .locator('[id="accountTable"] tbody tr:first-child td:nth-child(2)')
    .textContent();

  // New bank account needs to be created for the user to perform transfer,
  // So we need to create a new bank account each time we run the test
  // Click on link "Open New Account" to create a new bank account
  await page.getByRole("link", { name: "Open New Account" }).click();
  // CHECKING account type is predefined in first dropdown
  // Wait until ParaBank has filled the dropdown with at least one account
  await expect(
    page.locator('[id="fromAccountId"] option').first(),
  ).toBeAttached();
  // Select account number from second dropdown
  await page.locator('[id="fromAccountId"]').selectOption({ index: 0 });
  // Submit the form by clicking the button "Open New Account"
  await page.getByRole("button", { name: "Open New Account" }).click();

  // Verify that success message is displayed
  await expect(page.getByText("Account Opened!")).toBeVisible();

  // Verify that the new account number is displayed
  await expect(page.locator('[id="newAccountId"]')).toBeVisible();

  // Define a variable to store the newly created account number
  const newAccountNumber = await page
    .locator('[id="newAccountId"]')
    .textContent();

  await page.getByRole("link", { name: "Transfer Funds" }).click();

  // Fill out amount to be 100 $
  await page.locator('[id="amount"]').fill("100");

  // Select by default account number from the dropdown
  await page
    .locator('[id="fromAccountId"]')
    .selectOption({ label: defaultAccountNumber });

  // Select newly created account number from the dropdown
  await page
    .locator('[id="toAccountId"]')
    .selectOption({ label: newAccountNumber });

  // Click the button Transfer to submit the form
  await page.getByRole("button", { name: "Transfer" }).click();

  // Verify that the transfer is successful by checking the URL and success message is displayed
  await expect(page).toHaveURL(/transfer\.htm/);
  await expect(page.getByText("Transfer Complete!")).toBeVisible();

  // Verify that the transfer amount is displayed
  await expect(page.locator('[id="amountResult"]')).toHaveText("$100.00");

  // Verify that the transfer is reflected in the account balance of default account
  // By checking the balance after tranfer
  await page.getByRole("link", { name: "Accounts Overview" }).click();
  const defaultAccountBalanceAfterTransfer = await page
    .locator('[id="accountTable"] tbody tr:first-child td:nth-child(2)')
    .textContent();

  // Convert the balance strings to numbers for comparison
  const balanceBefore = parseFloat(
    defaultAccountBalance.replace(/[^0-9.-]+/g, ""),
  );
  const balanceAfter = parseFloat(
    defaultAccountBalanceAfterTransfer.replace(/[^0-9.-]+/g, ""),
  );

  // Verify that the balance after transfer is less than the balance before transfer by 200 $
  // 100 $ as deposit and 100 $ as transfer amount
  expect(balanceAfter).toBe(balanceBefore - 200);

  await page.close();
});
