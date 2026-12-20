import{test,expect} from "@playwright/test"

test.beforeEach('Open the page',async({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay')
})
test.afterEach('Close the browser',async({page})=>{
    await page.close()
})
test('mouse hover', async({page})=>{
    const mouseClick = page.locator('#toggleBtn')
    const originalToggleText = await mouseClick.textContent()
    await mouseClick.click()

    const toggledText = await mouseClick.textContent()
    expect (toggledText).not.toBe(originalToggleText)

})