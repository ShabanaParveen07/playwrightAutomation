import {test, chromium} from "@playwright/test"
test("Browser context demo",async()=>{
    // creating chromium browser
    const browser = await chromium.launch()
    // creating context
    const context1 = await browser.newContext()
    const context2 = await browser.newContext()
    // creating page
    const page1 = await context1.newPage()
    const page2 = await context2.newPage()

    await page1.goto("https://www.youtube.com/")
    await page2.goto("https://www.google.com/")

    //await page1.waitForTimeout(5000)
    //await page2.waitForTimeout(5000)

    await context1.close()
    await context2.close()
    await browser.close()

})