import {test,expect} from "@playwright/test"
test("Auth app pop",async({browser})=>{
    const context = await browser.newContext({
        httpCredentials:{
            username: "admin",
                password: "admin"
            }        

        })
    const page = await context.newPage()
    await page.goto("http://admin:admin@the-internet.herokuapp.com/basic_auth")
     // Navigate to the URL (without credentials in the URL)
    await page.goto("https://the-internet.herokuapp.com/basic_auth");

    // Verify successful authentication
    await expect(page.locator("text=Congratulations")).toBeVisible();

    await page.waitForTimeout(3000);
   

})