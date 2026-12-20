import{test,expect} from "@playwright/test"
test('Check Login functionality',async({page})=>{
    await page.goto('https://www.automationexercise.com/login')

    const userName = page.getByPlaceholder('Name')
    await userName.fill('Shabana')
    await expect(userName).toHaveValue('Shabana')

    const emailAddress = page.locator('[data-qa="signup-email"]')
    await emailAddress.fill('shabana@gmail.com')
    await expect(emailAddress).toHaveValue('shabana@gmail.com')
})