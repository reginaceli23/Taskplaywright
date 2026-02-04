import { test, expect } from "@playwright/test";

test("checkout successfully", async ({ page }) => {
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

  // tambah item ke keranjang
  // Item Sauce Labs Fleece Jacket
  await page.click('button[id="add-to-cart-sauce-labs-fleece-jacket"]');
  // Item Labs Backpack
  await page.click('button[id="add-to-cart-sauce-labs-backpack"]');
  // Item Bike Light
  await page.click('button[id="add-to-cart-sauce-labs-bike-light"]');

  // Pergi ke halaman keranjang
  await page.click("#shopping_cart_container > a");
  await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");

  // Click Tombol checout di halaman checkout
  await page.click("#checkout");

  // isi informasi checkout
  await page.fill("#first-name", "Carollus");
  await page.fill("#last-name", "Elvano");
  await page.fill("#postal-code", "12345");
  await page.locator("#continue").scrollIntoViewIfNeeded();
  await page.click("#continue");

  // selesaikan proses checkout
  await page.click("#finish");
  console.log("happy shopping");

  // click back home
  await page.click("#back-to-products");
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  console.log("back home");

  // click sidemenu
  const logout = page.locator("#react-burger-menu-btn");
  await logout.click();

  // click logoutlink
  const logoutlink = page.locator("#logout_sidebar_link");
  await logoutlink.click();
  await expect(page).toHaveURL("https://www.saucedemo.com/"); // redirect to login page
  console.log("successfully logout");
});
