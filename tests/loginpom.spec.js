import { test, expect } from "@playwright/test";
import loginActions from "./pom/objectActions/loginActions";

test("login with POM", async ({ page }) => {
    const objLogin = new loginActions(page);
    await objLogin.goto();
    await objLogin.inputLogin();
});

// npx playwright test --ui
// npx playwright show-report
// npx playwright test
// npx playwright test tests/login.spec.js
// npx playwright test tests/loginpom.spec.js
// npx playwright test --headed
