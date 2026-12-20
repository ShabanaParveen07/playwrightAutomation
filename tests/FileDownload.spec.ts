import{test,expect} from "@playwright/test"
import fs from 'fs'
test.beforeEach('Open the page',async({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay')
})
test.afterEach('Close the browser',async({page})=>{
    await page.close()
})
test('File download',async({page})=>{
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('button',{hasText:'Downlaod File'}).click(),
    ])
    expect(download.suggestedFilename()).toContain('Repoters.pdf')
    //const downloadPath = 'downloads/Repoters.pdf'
})