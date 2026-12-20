import{test,expect} from "@playwright/test"
test.beforeEach('Navigate to File uplaod page',async({page})=>{
     await page.goto('https://sdetqa.vercel.app/autoplay')
       
})
test.afterEach('closing the page',async({page})=>{
    await page.close()
})
test('Single File upload',async({page})=>{
    const FileUpload = page.locator('#singleFileInput')
    await FileUpload.setInputFiles('C:/Users/shaik.parveen/Downloads/Annotations_Grouping_Hooks_Tagging.pdf')
    const uploadButton = page.getByRole('button',{name:'Upload Single File'})
    await expect(uploadButton).toContainText(/Upload Single File/)
})
test('Multifile upload',async({page})=>{
    const MultiFile = page.locator('#multipleFilesInput')
    await MultiFile.setInputFiles('C:/Users/shaik.parveen/Downloads/Annotations_Grouping_Hooks_Tagging.pdf')
    await MultiFile.setInputFiles('C:/Users/shaik.parveen/Downloads/Repoters.pdf')
    const uploadMultifile = page.getByRole('button',{name:'Upload Multiple Files'})
    await expect(uploadMultifile).toContainText(/Upload Multiple Files/)
})
