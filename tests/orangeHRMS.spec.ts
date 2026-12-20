import {test,expect} from "@playwright/test"
test ("verfiy the login of HRMS with web table",async({page})=>{
    await page.goto("https://awesomeqa.com/hr/web/index.php/auth/login");
    await page.getByRole("textbox",{name:'username'}).fill('admin');
    await page.getByRole('textbox',{name:'password'}).fill('Awesomeqa@4321')
    await page.getByRole('button',{name:'Login'}).click();

    await page.locator('oxd-table-row')

})