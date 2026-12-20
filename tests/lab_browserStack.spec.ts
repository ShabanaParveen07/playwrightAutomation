import {test,expect} from "@playwright/test"

const pageUrl = "https://www.bstackdemo.com/"

test.describe('Browser stack Handling optin',()=>{
    test.beforeEach(async({page})=>{
        await page.goto(pageUrl)
    })
    test('Product sort and print lowest/highest price with names', async ({ page }) => {

        const orderBtdropdown = page.locator('div.sort>select')
        await expect(orderBtdropdown).toBeVisible();
        await expect(orderBtdropdown).toBeEnabled();
        await orderBtdropdown.selectOption({label:'Lowest to highest'})
        const priceElement = page.locator('div.val');
        const nameElement = page.locator('p.shelf-item__title');

        const price = await priceElement.allInnerTexts();
        const name = await nameElement.allInnerTexts();

        expect(price.length).toBe(name.length)
        console.log('printing product name along with price');
        for(let i=0;i<name.length;i++){
            console.log(`${name[i]}:${price[i]}`);
        }
       console.log(`Lowest price product: ${name[0]}:${price[0]}`);
       console.log(`Higest price product: ${name[name.length -1]}: ${price[price.length-1]}`);
       
    })
})