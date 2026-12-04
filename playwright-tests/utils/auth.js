import {expect} from "@playwright/test";
import {generateUserData} from "./userData.js";

export const registerNewUser = async (page) => {
 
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

  return userData;
};