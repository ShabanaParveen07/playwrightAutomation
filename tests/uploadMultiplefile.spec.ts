import {test,expect} from "@playwright/test"
test.beforeEach('Navigate to file upload page', async({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay')
    await expect(page).toHaveTitle(/Web Automation Playground/)
})
test('uploading multiple files',async({page})=>{
    const multileFileInput = page.locator('#multipleFilesInput')
    const multiFileButton = page.getByRole('button',{name:' Upload Multiple Files'})
    const uploadStatus= page.locator('#multipleFilesStatus')
    
    await page.waitForLoadState('load') // waiting for page to load

    await multileFileInput.setInputFiles(['upload/Sample1.txt','upload/Sample2.txt'])
    await multiFileButton.click()
    await expect(uploadStatus).toContainText('Sample1.txt')
    await expect(uploadStatus).toContainText('Sample2.txt')
})