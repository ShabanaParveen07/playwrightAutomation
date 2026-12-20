import{test,expect} from "@playwright/test"
test.beforeEach('Naviagte to file upload page',async({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay')
    //await expect(page).toHaveURL(/autoplay/)
})
/* test.afterEach('Closin the page',async({page})=>{
    await page.close() 
});*/
test("upload a file",async({page})=>{
    const singleFileInput = page.locator('#singleFileInput')
    const uploadSingleButton = page.getByRole('button',{name:'Upload Single File'})
    const uploadStatus = page.locator('#singleFileStatus')
    /*await singleFileInput.setInputFiles("upload/Sample.txt")
    await uploadSingleButton.click()
    await expect(uploadStatus).toHaveText(/Single file selected: Sample.txt/)
    await page.waitForTimeout(5000)*/

    await singleFileInput.setInputFiles("upload/WebTable.pdf")
    await uploadSingleButton.click()
    await expect(uploadStatus).toHaveText(/Single file selected: WebTable.pdf/)
    await page.waitForTimeout(5000)
})
