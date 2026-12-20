import {test,expect} from "@playwright/test"
test("handling multiple tabs",async({browser})=>{
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://sdetqa.vercel.app/autoplay")
    const [newTab] = await Promise.all([
        context.waitForEvent('page'),
        page.locator('button',{hasText:'NewTab'}).click()
    ])
    console.log(await newTab.title())
    await expect(newTab).toHaveTitle(/Playwright/)
    await expect(newTab).toHaveURL(/playwright.dev/)
    await context.close()
})
test("new window handling",async({browser})=>{
    const context1 = await browser.newContext()
    const page1 = await context1.newPage()
    await page1.goto('https://sdetqa.vercel.app/autoplay')
    const[newTab] = await Promise.all([
        context1.waitForEvent('page'),
        page1.locator('button',{hasText:'NewTab'}).click()

    ])
    await page1.waitForTimeout(5000)
    console.log("Number of pages in context:",context1.pages.length)
    await page1.waitForTimeout(3000)

   console.log(await newTab.title())

   await expect(newTab).toHaveTitle(/Playwright/)
   await expect(newTab).toHaveURL(/playwright.dev/)

   await context1.close()

})