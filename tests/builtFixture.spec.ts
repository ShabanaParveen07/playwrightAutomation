import {test,expect} from "@playwright/test"
/*test("page fixture test",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    const buttonClick = page.locator("text=Register")
    await buttonClick.click()
    await expect(page).toHaveURL(/register/)
});

//browser --> Context --> 2 pages
test("Context page with two browser",async({context})=>{
    const myPage1 = await context.newPage()
    await myPage1.goto("https://demowebshop.tricentis.com/")
    await myPage1.locator("text=Register").click();
    await expect(myPage1).toHaveURL(/register/)

    const mypage2 =await context.newPage()
    await mypage2.goto("https://www.google.com/")
    await expect (mypage2).toHaveURL(/google/)
})*/
// browser --> Context 1(Page1,page2)-->Context2 (page1 ,page2)
test("multiple context and multiple pages",async({browser})=>{
    const context1 = await browser.newContext();
    const page1 = await context1.newPage()
    await page1.goto("https://www.google.com/")

    const page2 = await context1.newPage()
    await page2.goto("https://www.rediff.com/")

    const context2 = await browser.newContext()
    const page3 = await context2.newPage()
    await page3.goto("https://www.google.com/")

    const page4 = await context2.newPage()
    await page4.goto("https://www.rediff.com/")

   /* await page1.waitForTimeout(15000)
    await page2.waitForTimeout(15000)
    await context2page1.waitForTimeout(15000)
    await context2page2.waitForTimeout(15000) */

    await context1.close()
    await context2.close()
    //await browser.close()
})