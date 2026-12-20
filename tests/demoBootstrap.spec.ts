import{test,expect} from "@playwright/test"
test('Bootstrap drop down',async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect(page.getByRole('heading',{name:'Login'})).toBeVisible();
    // Enter user name as admin
    await page.locator('input[name="username"]').fill('Admin');
    await expect(page.locator('input[name="username"]')).toHaveValue('Admin');

    // Enter password as admin123
    await page.locator('input[name="password"]').fill('admin123');
    await expect(page.locator('input[name="password"]')).toHaveValue('admin123');

    // Click on submit button
    await page.locator('button[type="submit"]').click();

    //await expect(page.locator('input[type:"submit"]')).toBeEnabled();
    // navigate to PIM page
    await expect(page.getByRole('link',{name:'PIM'})).toBeVisible();
    await page.getByRole('link',{name:'PIM'}).click()
    
    // click on job Title 
    const jobtitleDropdown = page.locator('form i').nth(2);
    await jobtitleDropdown.click()

    // capture the options
    const options = page.locator('div[role="listbox"] span')
    await expect(options.first()).toBeVisible();

    // count number of options
    const count = await options.count();
    console.log("number of options", count)

    // get text of all the options
    const allOptions = await options.allTextContents()
    console.log("Dropdown options", allOptions)

    // Iterate through options and print each one
    for(let i=0;i<count;i++){
        const option = options.nth(i)
        const optionText = await option.textContent()
        console.log(optionText)
        if(optionText==='Automaton Tester'){
           await option.click()
            break
        }
    }
    await expect(page.locator('.oxd-select-option').nth(2)).toHaveText('Automaton Tester')
})