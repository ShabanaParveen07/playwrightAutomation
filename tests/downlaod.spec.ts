import{test,expect} from "@playwright/test"
test.beforeEach('Navigate to page',async({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay')
    await expect(page).toHaveTitle('Web Automation Playground')
})
test('Download file',async({page})=>{
    const downloadfile = page.getByRole('button',{name:'Download File'})
    
})