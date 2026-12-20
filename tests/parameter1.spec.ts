import{test,expect} from "@playwright/test"
const searchItems:string[]=['laptop','Gift card','smartphone','monitor']

test.describe("search items",async()=>{
    searchItems.forEach((item) => {
    test(`search test for ${item}`,async({page})=>{
        await page.goto('https://demowebshop.tricentis.com/')
        await page.locator('#small-searchterms').fill(item)
        await page.locator('input[type="submit"]').click()
        await expect.soft(page.locator('h2 a').nth(0)).toContainText(item,{ignoreCase:true});

    })
})
})