import {test,expect} from "@playwright/test";
import checkoutAction from "./pom/objectActions/checkoutActions";
const {default: loginActions} = require('../tests/pom/objectActions/loginActions');

test("login with POM", async ({ page }) => {
    const objLogin = new loginActions(page);
    await objLogin.goto();
    await objLogin.inputLogin();
});

test("checkout successfully with pom", async ({page}) =>{
    const objCheckout = new checkoutAction (page);
    await objCheckout.goto();
    await objCheckout.actionCheckout();
});
