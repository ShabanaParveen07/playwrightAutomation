import {test,expect} from "@playwright/test"
test("Verify the flipkart website",async({page})=>{
    page.goto("https://www.flipkart.com")

    const flipkartImage = page.getByAltText("Image").nth(1);
    await expect(flipkartImage).toBeVisible();
    

});