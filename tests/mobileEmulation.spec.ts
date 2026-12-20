import {test,expect, devices} from "@playwright/test"
test("Emulator Test on iPhone 15", async({browser})=>{
    const context = await browser.newContext({...devices['iPhone 15 Plus']})
    const page =await context.newPage()
    await page.goto("https://www.youtube.com/")
    await page.waitForTimeout(15000)
})

// We are using Emulator setup from playwright.config.ts file.
/*
{
      name: 'Mobile Safari',
      use: { ...devices['iPhone 15'] },
    }
*/
test("Emulator test on iPhone15 from config file", async({page})=>{

    await page.goto('https://www.google.com/');
    await page.waitForTimeout(10000);

})