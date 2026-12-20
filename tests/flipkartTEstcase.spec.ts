import{test,expect} from "@playwright/test"
test("Flipkart Test scenario",async({page})=>{
    await page.goto("https://www.flipkart.com/")

    const closeButton = page.getByText("✕",{exact:true})
    await closeButton.click()

    // 2. Search for a Product
    const searchBox = page.getByRole('textbox',{name:'Search for Products, Brands and More'})
    await expect(searchBox).toBeVisible();
    await searchBox.fill('smart');

    // Handle Auto-Suggest Dropdown
    await page.waitForTimeout(3000);

    const suggestion = page.locator('form ul li');
    await expect(suggestion.first()).toBeVisible();

    const countItems = await suggestion.count()
    console.log("number of items",countItems)

})