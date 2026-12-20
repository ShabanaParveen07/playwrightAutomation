/* Multiple user login in the same browser*/
import{test,chromium} from "@playwright/test"
test("Browser context with multiple user",async()=>{
    const browser  = await chromium.launch()
    // user 1 context(Admin)
    const adminContext = await browser.newContext()
    const adminPage = await adminContext.newPage()

    // user 2 context(Customer)
    const customerContext = await browser.newContext()
    const customerPage = await customerContext.newPage()

    // Login as Admin
    await adminPage.goto("https://www.saucedemo.com/")
    await adminPage.locator("#user-name").fill("standard_user")
    await adminPage.locator("#password").fill("secret_sauce")
    await adminPage.locator("#login-button").click();

    // Login as Customer
    await customerPage.goto("https://www.saucedemo.com/")
    await customerPage.locator("#user-name").fill("visual_user")
    await customerPage.locator("#password").fill("secret_sauce")
    await customerPage.locator("#login-button").click();

    console.log("Both are independent page")
    await adminPage.waitForTimeout(5000);
    await customerPage.waitForTimeout(5000);

    await adminContext.close()
    await customerContext.close()
    await browser.close()

})