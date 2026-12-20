<<<<<<< HEAD
import { test, expect} from "@playwright/test";

test("verify browser context with testing academy",async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(' https://app.thetestingacademy.com/playwright/ttacart/');
    await context.close();
});

test("verify browser context with TTA bank", async({browser})=>{
    const context1 = await browser.newContext();
    const page = await context1.newPage();
    await page.goto('https://tta-bank-digital-973242068062.us-west1.run.app/');
    await context1.close();
});
=======
import {test,expect} from "@playwright/test"

test("verify the BCP for first browser", async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://app.thetestingacademy.com/playwright/ttcart");
    await context.close();
});
test("verify the BCP for second browser", async({browser})=>{
    const context1 = await browser.newContext();
    const page1 = await browser.newPage();
    await page1.goto("https://tta-bank-digital-973242068062.us-west1.run.app/");
    await context1.close();
})
>>>>>>> b7a26ccc748fef83b0e8d4e01840b95dbc33123a
