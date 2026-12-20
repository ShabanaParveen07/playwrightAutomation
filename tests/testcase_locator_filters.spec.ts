import {test,expect} from "@playwright/test"


test.beforeEach(async({page})=>{
    await page.goto('https://sdetqa.vercel.app/filters_practice.html')

})

test.afterEach(async({page})=>{
    await page.close()
})

/* TC 1 Verify "Add to cart" for Product 2 */
test ('Verify "Add to cart" for Product 2',async ({page})=>{
    const ProductButton2 = page.getByRole('listitem').filter({hasText:'Product 2'})
    .getByRole('button',{name:'Add to cart'});
    await expect (ProductButton2).toBeVisible();  
    await ProductButton2.click(); 
});

/* TC 2 Count items not having "Out ofstock" */

test('Count items not having "Out ofstock',async ({page})=>{

    const instockList = 
    page.locator('.card').nth(1)
    .getByRole('listitem')
    .filter({hasNotText:'Out of stock'});
    await expect(instockList).toHaveCount(3);
});

/* TC 3 Find items with "In stock"*/
test('Find items with "In stock', async({page})=>{
    const itemsInstock = page.getByRole('listitem').filter({hasText:'In stock'});
    await expect(itemsInstock).toHaveCount(3);
})

/* TC 4 Find items with "Out of stock" */

test('Find items with "Out of stock',async({page})=>{
    const itemsOutstock = page.getByRole('listitem').filter({hasText:'Out of stock'});
    await expect(itemsOutstock).toHaveCount(2);
})

/* TC- 5 Verify elements using data-testid*/
test('Verify elements using data-testid',async({page})=>{
    const apple = page.getByTestId('apple');
    await expect(apple).toBeVisible();
    await expect(apple).toContainText('apple');

    const banana = page.getByTestId('banana');
    await expect(banana).toBeVisible();
    await expect(banana).toContainText('banana');

    const orange = page.getByTestId('orange');
    await expect(orange).toBeVisible();
    await expect(orange).toContainText('orange');

    const kiwi = page.getByTestId('kiwi');
    await expect(kiwi).toBeVisible();
    await expect(kiwi).toContainText('kiwi');

    const mango = page.getByTestId('mango');
    await expect(mango).toBeVisible();
    await expect(mango).toContainText('mango');
});
/* TC-6 Count all elements with test ids */

test('Count all elements with test ids',async({page})=>{
    const allItems = page.locator('[data-testid]');

    const firstElement = allItems.first();
    const lastElement = allItems.last();
    const thirdElement = allItems.nth(3);
    const secondElement = allItems.nth(2);
    const fourthElement = allItems.nth(4);

    console.log('List of fruits', await firstElement.innerText(), await lastElement.innerText(),await thirdElement.innerText(), await secondElement.innerText(), await fourthElement.innerText());
    await expect(allItems).toHaveCount(5);
});

/* TC -7 Find "Say goodbye" button for John*/
test('Find "Say goodbye" button for John', async({page})=>{
    const goodbyeButton = page.getByRole('listitem').filter({hasText:'John'})
    .getByRole('button',{name: 'Say goodbye'});

    await expect(goodbyeButton).toBeVisible();
    await expect(goodbyeButton).toHaveText('Say goodbye');
});

/* TC -8 Find "Say hello" button for Mary */
test('Find "Say hello" button for Mary', async({page})=>{
    const sayhelloButton = page.getByRole('listitem').filter({hasText:'Mary'})
    .getByRole('button',{name:'Say hello'});

    await expect(sayhelloButton).toBeVisible();
    await expect(sayhelloButton).toHaveText('Say hello');
});

/* TC- 9 Count "Say hello" buttons for John */
test('Count "Say hello" buttons for John',async({page})=>{
    const sayhelloButton = page.getByRole('listitem').filter({hasText:'John'})
    .getByRole('button',{name:'Say hello'});

    await expect(sayhelloButton).toBeVisible();
    await expect(sayhelloButton).toHaveCount(1);
});
/* Count "Say goodbye" buttons forMary*/
test('Count "Say goodbye" buttons forMary',async({page})=>{
    const saygoodbye =page.getByRole('listitem').filter({hasText:'Mary'})
    .getByRole('button',{name:'Say hello'});
    await expect(saygoodbye).toBeVisible();
    await expect(saygoodbye).toHaveCount(1);
});

/* TC -11 Count all buttons for John */
test('Count all buttons for John',async({page})=>{
    const allbuttonsJohn= page.getByRole('listitem').filter({hasText:'John'})
    .getByRole('button');
    await expect(allbuttonsJohn).toHaveCount(2);
});

/* TC -12 Find "Subscribe" buttons usingmultiple conditions*/
test('Find "Subscribe" buttons usingmultiple conditions',async({page})=>{
    const SubscribeButton = page.getByRole('button').and(page.getByTitle('Subscribe',{exact:true}));
    
    await expect(SubscribeButton).toHaveCount(2);
    await expect(SubscribeButton.first()).toBeVisible();
});

<<<<<<< HEAD
/* TC-13  Find "Unsubscribe" button*/
test(' Find "Unsubscribe" button', async({page})=>{
    const unsubscribeButton = page.getByRole('button').filter({hasText:'Unsubscribe'});
    await expect(unsubscribeButton).toHaveCount(1);
})

/*  TC-14 Find "details" buttons for done tasks*/
test(' Find "details" buttons for done tasks',async({page})=>{
    const doneButton = page.getByRole('listitem').filter({hasText:'done'})
    .getByRole('button').filter({hasText:'details'});
    await expect(doneButton).toHaveCount(2);
});

/* TC-15 Find "details" button for pending tasks*/
test('Find "details" button for pending tasks',async({page})=>{
    const pendingButton = page.getByRole('listitem').filter({hasText:'pending'})
    .getByRole('button').filter({hasText:'details'});
    await expect(pendingButton).toHaveCount(1);
});
/* TC -16 Count tasks with "done" status */

test('Count tasks with "done" status',async({page})=>{
    const doneButton1 = page.getByRole('listitem')
});

/* TC-17 Find tasks not marked "done */
test('Find tasks not marked "done',async({page})=>{
    const notdoneButton = page.locator('.card').filter({hasText:'extra · filter combo'})
    .getByRole('listitem').filter({hasNotText:'done'});
    await expect(notdoneButton).toHaveCount(2);
});
/* TC-18 Verify Product 2 button*/
test('Verify Product 2 button',async({page})=>{
    const product2Button = page.getByRole('listitem').filter({hasText:'Product 2'})
    .getByRole('button').filter({hasText:'Add to cart'});
    await expect(product2Button).toBeVisible();
});

/* TC-19 Verify stock status counts */

test('Verify stock status counts',async({page})=>{
  const instockCount = page.getByRole('listitem').filter({hasText:'In stock'});
  const outstockCount = page.getByRole('listitem').filter({hasText:'Out of stock'});

  await expect(instockCount).toHaveCount(3);
  await expect(outstockCount).toHaveCount(2);
}

)
=======
>>>>>>> b7a26ccc748fef83b0e8d4e01840b95dbc33123a
