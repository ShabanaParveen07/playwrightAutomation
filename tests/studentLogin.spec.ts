import {test,expect} from "@playwright/test"
test("verify the student login", async ({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");
    //await page.waitForLoadState('networkidle');
    await page.fill("#email","shabana@gmail.com");
    await page.fill("#password", "test@123");
    await page.getByRole('checkbox').check();
    await page.getByTestId("login-button").click();
    await expect(page).toHaveURL(/yes#login-success/);
    
});