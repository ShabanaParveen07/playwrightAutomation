import {test,expect} from "@playwright/test"

/* App URL : https://demowebshop.tricentis.com/
Test 1: Open Application
Test 2: Verify Logo Visibility
Test 3: Find Products Containing "computer"
Test 4: Print Product Details - first, nth & last
Test 5: Find Products Starting with "/build"
Test 6: Verify Register Link visible
Test 7: Verify Last Social Media Link - should be 'Google+'
Test 8: Verify Second Social Media Link - should be 'Twitter'*/
const url:string ='https://demowebshop.tricentis.com'

test.beforeEach(async({page})=>{
    await page.goto(url)
});

/* test.afterEach(async({page})=>{
   await page.close();
}); */
/* TC-01 Open Application */
test('Open Application',async({page})=>{
    await expect(page).toHaveURL(url);
});
/* TC-02 Verify the logo Visiblity */
test('Verify Logo Visibility',async({page})=>{
    const logoImage = page.locator('img[alt="Tricentis Demo Web Shop"]');
    await expect(logoImage).toBeVisible();
});
/* TC-03 Find Products Containing "computer"*/
test('Find Products Containing "computer"',async({page})=>{
    const productcompuer = page.locator('a[href*="computer"]');
    const count: number = await productcompuer.count();
    expect(count).toBeGreaterThan(0);
});
/* TC-04 Print Product Details - first, nth & last*/
test('print list of products',async({page})=>{
    const productList = page.locator('h2')
});
