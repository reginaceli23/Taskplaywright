import checkoutPage from "../locator/checkoutPage";
import { expect } from "@playwright/test";

export default class checkoutAction {
    constructor(page) {
        this.page = page;
        this.checkoutPage = new checkoutPage();
        this.logo = page.locator(this.checkoutPage.logo);
        this.inputUsername = page.locator(this.checkoutPage.inputUsername);
        this.inputPassword = page.locator(this.checkoutPage.inputPassword);
        this.buttonLogin = page.locator(this.checkoutPage.buttonLogin);
        this.buttonFleeceJacket = page.locator(this.checkoutPage.buttonFleeceJacket);
        this.buttoncartBackpack = page.locator(this.checkoutPage.buttoncartBackpack);
        this.buttonBikelight = page.locator(this.checkoutPage.buttonBikelight);
        this.iconCart = page.locator(this.checkoutPage.iconCart);
        this.buttonCheckout_cart = page.locator(this.checkoutPage.buttonCheckout_cart);
        this.inputFirstname = page.locator(this.checkoutPage.inputFirstname);
        this.inputLastname = page.locator(this.checkoutPage.inputLastname);
        this.inputPostalcode = page.locator(this.checkoutPage.inputPostalcode);
        this.buttonContinue = page.locator(this.checkoutPage.buttonContinue);
        this.buttonFinish = page.locator(this.checkoutPage.buttonFinish);
        this.messageComplete = page.locator(this.checkoutPage.messageComplete);
        this.messageThank = page.locator(this.checkoutPage.messageThank);
        this.buttonBackhome = page.locator(this.checkoutPage.buttonBackhome);
    }
    async goto() {
        await this.page.goto("https://www.saucedemo.com/");
    }
// logo should be able to appear
    async actionCheckout(){
        await expect(this.logo).toBeVisible();
        await expect(this.logo).toHaveText("Swag Labs");
        console.log("logo appear Swag Labs");

        await this.inputUsername.fill("standard_user");
        await expect(this.inputUsername).toHaveValue("standard_user");
        await this.inputPassword.fill("secret_sauce");
        await expect(this.inputPassword).toHaveValue("secret_sauce");
        await this.buttonLogin.click();

        await expect(this.page).toHaveURL("https://www.saucedemo.com/inventory.html");

        await this.buttonFleeceJacket.click();
        await this.buttoncartBackpack.click();
        await this.buttonBikelight.click();

        await this.iconCart.click();

        await this.buttonCheckout_cart.click();

        await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");

        await this.inputFirstname.fill("Carollus");
        await expect(this.inputFirstname).toHaveValue("Carollus");
        await this.inputLastname.fill("Elvano");
        await expect(this.inputLastname).toHaveValue("Elvano");
        await this.inputPostalcode.fill("12345");
        await expect(this.inputPostalcode).toHaveValue("12345");
        await this.buttonContinue.click();

        await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html");

        await this.buttonFinish.click();

        await expect(this.messageComplete).toBeVisible();
        await expect(this.messageComplete).toHaveText("Checkout: Complete!");
        console.log("Checkout: Complete!");

        await expect(this.messageThank).toBeVisible();
        await expect(this.messageThank).toHaveText("Thank you for your order!");
        console.log("Thank you for your order!");
    }
}