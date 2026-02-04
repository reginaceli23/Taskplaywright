import { test, expect } from "@playwright/test";

test("Login successfully with valid credentials", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  // verification logo appear
  const logo = page.locator("#root > div > div.login_logo");
  await expect(logo).toBeVisible();
  await expect(logo).toHaveText("Swag Labs");
  console.log("logo visible");

  // fill autentification
  const inputUsername = page.locator("#user-name");
  await inputUsername.fill("standard_user");
  await expect(inputUsername).toHaveValue("standard_user");
  const inputPassword = page.locator("#password");
  await inputPassword.fill("secret_sauce");                                           
  await expect(inputPassword).toHaveValue("secret_sauce");

  // click button login
  const buttonLogin = page.locator("#login-button");
  await buttonLogin.click();

  // Verifikasi apakah login berhasil
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  console.log("Login successfully");
});

test("Login fails with incorrect username", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  // verification logo appear
  const logo = page.locator("#root > div > div.login_logo");
  await expect(logo).toBeVisible();
  await expect(logo).toHaveText("Swag Labs");
  console.log("logo visible");

  // fill autentification
  const inputUsername = page.locator("#user-name");
  await inputUsername.fill("standard_user1");
  await expect(inputUsername).toHaveValue("standard_user1");
  const inputPassword = page.locator("#password");
  await inputPassword.fill("secret_sauce");
  await expect(inputPassword).toHaveValue("secret_sauce");

  // click button login
  const buttonLogin = page.locator("#login-button");
  await buttonLogin.click();

  // verify error message
  const errorMessage = page.locator(
    "#login_button_container > div > form > div.error-message-container.error > h3",
  );
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText(
    "Epic sadface: Username and password do not match any user in this service",
  );
});

test("Login fails with incorrect password", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  // verification logo appear
  const logo = page.locator("#root > div > div.login_logo");
  await expect(logo).toBeVisible();
  await expect(logo).toHaveText("Swag Labs");
  console.log("logo visible");

  // fill autentification
  const inputUsername = page.locator("#user-name");
  await inputUsername.fill("standard_user");
  await expect(inputUsername).toHaveValue("standard_user");
  const inputPassword = page.locator("#password");
  await inputPassword.fill("secret_");
  await expect(inputPassword).toHaveValue("secret_");

  // click button login
  const buttonLogin = page.locator("#login-button");
  await buttonLogin.click();

  // verify error message
  const errorMessage = page.locator(
    "#login_button_container > div > form > div.error-message-container.error > h3",);
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText(
    "Epic sadface: Username and password do not match any user in this service",
  );
});

test("Login fails with empty password", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  // verification logo appear
  const logo = page.locator("#root > div > div.login_logo");
  await expect(logo).toBeVisible();
  await expect(logo).toHaveText("Swag Labs");
  console.log("logo visible");

  // fill autentification
  const inputUsername = page.locator("#user-name");
  await inputUsername.fill("standard_user");
  await expect(inputUsername).toHaveValue("standard_user");

  // click button login
  const buttonLogin = page.locator("#login-button");
  await buttonLogin.click();

  // verify error message
  const errorMessage = page.locator(
    "#login_button_container > div > form > div.error-message-container.error > h3",
  );
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText("Epic sadface: Password is required");
});

test("Login fails with empty username", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  // fill autentification
  const inputPassword = page.locator("#password");
  await inputPassword.fill("secret_sauce");
  await expect(inputPassword).toHaveValue("secret_sauce");

  // click button login
  const buttonLogin = page.locator("#login-button");
  await buttonLogin.click();

  // verify error message
  const errorMessage = page.locator(
    "#login_button_container > div > form > div.error-message-container.error > h3",
  );
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText("Epic sadface: Username is required");
});

test("Verify login fails with empty username and password", async ({ page,}) => {
  await page.goto("https://www.saucedemo.com/");

  // verification logo appear
  const logo = page.locator("#root > div > div.login_logo");
  await expect(logo).toBeVisible();
  await expect(logo).toHaveText("Swag Labs");
  console.log("logo visible");

  // click button login
  const buttonLogin = page.locator("#login-button");
  await buttonLogin.click();

  // verify error message
  const errorMessage = page.locator(
    "#login_button_container > div > form > div.error-message-container.error > h3",
  );
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText("Epic sadface: Username is required");
});

test.beforeEach(async ({ page }) => {
  // proses login
  // go to website
  await page.goto("https://www.saucedemo.com/");

  // verification logo appear
  const logo = page.locator("#root > div > div.login_logo");
  await expect(logo).toBeVisible();
  await expect(logo).toHaveText("Swag Labs");
  console.log("logo visible");

  // fill autentification
  const inputUsername = page.locator("#user-name");
  await inputUsername.fill("standard_user");
  await expect(inputUsername).toHaveValue("standard_user");
  const inputPassword = page.locator("#password");
  await inputPassword.fill("secret_sauce");
  await expect(inputPassword).toHaveValue("secret_sauce");

  // click button login
  const buttonLogin = page.locator("#login-button");
  await buttonLogin.click();

  // Verifikasi apakah login berhasil
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
});

test("Verify successful logout", async ({ page }) => {
  // click sidemenu
  const logout = page.locator("#react-burger-menu-btn");
  await logout.click();

  // click logoutlink
  const logoutlink = page.locator("#logout_sidebar_link");
  await logoutlink.click();
  await expect(page).toHaveURL("https://www.saucedemo.com/"); // redirect to login page
  console.log("successfully logout");
});

